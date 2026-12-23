// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_user = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const { id, address: $pattern_address } = input.user;
	const { address: { city: city2, street: $address_street } } = input.user;
	let shown = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (shown) {
			const $scope1_id = _scope_id();
			_html(`<p>${_text_mark($scope1_id, "#text/0", $pattern_address.street, $wg__input_user)}</p><p>${_text_mark($scope1_id, "#text/1", $address_street, $wg__input_user)}</p>`);
			_scope($scope1_id, {}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		$pattern_address_street: $pattern_address.street,
		$address_street,
		shown
	}, "__tests__/template.marko", 0, {
		$pattern_address_street: ["$pattern.address.street", "1:8"],
		$address_street: ["$address.street", "3:19"],
		shown: "4:6"
	});
}, 1);
