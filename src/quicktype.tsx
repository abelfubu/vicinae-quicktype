import {
  Action,
  ActionPanel,
  Clipboard,
  Grid,
  Icon,
  Toast,
  showHUD,
  showToast,
} from '@vicinae/api'

import { Command } from '@models/command.model'
import { quicktypeJSON } from '@libs/quicktype/quicktype'
import { commands } from './commands'

async function handleAction(command: Command): Promise<void> {
  const toast = await showToast({
    style: Toast.Style.Animated,
    title: 'Creating your type',
  })

  try {
    const json = await Clipboard.readText()

    const { lines } = await quicktypeJSON(command.lang, 'Root', json)

    await Clipboard.copy(lines.join('\n'))

    await showHUD('Type copied to clipboard!')
  } catch (error) {
    toast.style = Toast.Style.Failure
    toast.title = 'Error parsing JSON'
    toast.message = String(error)
  }
}

export default function SimpleList() {
  return (
    <>
      <Grid
        searchBarPlaceholder="Search languages..."
        inset={Grid.Inset.Large}
        columns={6}
      >
        <Grid.Section title={'Transform JSON from clipboard'}>
          {commands.map((command) => (
            <Grid.Item
              content={command.icon}
              key={command.lang}
              title={command.name}
              keywords={[command.lang]}
              actions={
                <ActionPanel>
                  <Action
                    title="Generate Type"
                    icon={Icon.Cog}
                    onAction={async () => handleAction(command)}
                  />
                </ActionPanel>
              }
            />
          ))}
        </Grid.Section>
      </Grid>
    </>
  )
}
