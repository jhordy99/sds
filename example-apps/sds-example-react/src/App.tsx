import {
  SdsButton,
  SdsButtonDanger,
  SdsFieldset,
  SdsFieldGroup,
  SdsInputField,
  SdsLegend,
  SdsForm,
  SdsSelectField,
  SdsSelectItem,
  SdsSlider,
  SdsText,
  SdsButtonGroup,
  SdsCheckboxField,
} from 'sds-react-components';
import './App.css';
import { useState } from 'react';

function App() {
  const [disabled, setDisabled] = useState(false);

  const toggleDisabled = () => setDisabled(!disabled);

  const handleSubmit = () => {
    window.alert('Submitted in React env!');
  };

  return (
    <main className="main">
      <SdsCheckboxField
        selected={disabled}
        label="Disable form"
        onChange={toggleDisabled}
      />
      <SdsForm>
        <SdsFieldset disabled={disabled}>
          <SdsLegend>Shipping Details</SdsLegend>
          <SdsText>
            Without this your odds of getting your order are low.
          </SdsText>

          <SdsFieldGroup>
            <SdsInputField
              required={true}
              defaultValue="123 Example Ln."
              label="Delivery Address"
              description="Used to simulate delivery destination"
              disabled={disabled}
            />
            <SdsSelectField
              label="Country"
              description="Affects available shipping options"
              disabled={disabled}
            >
              <SdsSelectItem id="ca">Canada</SdsSelectItem>
              <SdsSelectItem id="mx">Mexico</SdsSelectItem>
              <SdsSelectItem id="us" selected>
                United States
              </SdsSelectItem>
            </SdsSelectField>
            <SdsSlider
              name="range"
              label="Delivery Speed"
              description="Description"
              defaultValue="40"
              showOutput
              disabled={disabled}
            />
          </SdsFieldGroup>

          <SdsButton variant="neutral" size="small" type="reset" disabled={disabled}>
            Clear all
          </SdsButton>
        </SdsFieldset>
        <SdsButtonGroup align="justify">
          <SdsButton variant="subtle" disabled={false} type="button">
            Cancel
          </SdsButton>
          <SdsButton disabled={disabled} type="submit" onClick={handleSubmit}>
            Confirm
          </SdsButton>
        </SdsButtonGroup>
      </SdsForm>
    </main>
  );
}

export default App;
