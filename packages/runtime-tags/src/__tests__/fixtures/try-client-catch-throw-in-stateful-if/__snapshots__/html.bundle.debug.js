// template.marko
function len(data) {
	return data.label.length;
}
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_data = _write_guard($scope0_reason, 0), $wi__input_data = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_data__closures = new Set();
	const $open__closures = new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_try($scope0_id, "#text/1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "#text/0", len(input.data), $wg__input_data)}</p>`);
				_subscribe($wi__input_data && $input_data__closures, _scope($scope2_id, {}, "__tests__/template.marko", "7:4"), "__tests__/template.marko_2_input_data#0:4/subscribe", $wg__input_data);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_subscribe($open__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "6:2"), "__tests__/template.marko_1_open#0:5/subscribe");
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko_3*content");
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		input_data: input.data,
		open,
		"ClosureScopes:input_data/6": $wi__input_data && $input_data__closures,
		"ClosureScopes:open/7": $open__closures
	}, "__tests__/template.marko", 0, {
		input_data: ["input.data"],
		open: "4:6"
	});
}, 1);
