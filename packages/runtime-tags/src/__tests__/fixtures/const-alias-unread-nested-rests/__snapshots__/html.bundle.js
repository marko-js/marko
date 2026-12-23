// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_user = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const { id, address: $pattern_address } = input.user;
	const { address: { city: city2, street: $address_street } } = input.user;
	let shown = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "a", $pattern_address.street, $wg__input_user)}</p><p>${_text_mark($scope1_id, "b", $address_street, $wg__input_user)}</p>`);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a0");
	_scope($scope0_id, {
		h: $pattern_address.street,
		k: $address_street,
		l: shown
	});
}, 1);
