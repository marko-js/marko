// template.marko
_shells({
	a4: "a4 !a0; D ;<button> </button>",
	a: "a;D l%;<form method=POST action=/save><input name=text></form><!><!>",
	a3: [[[["Pa", "a4"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<form method=POST action=/save><input${_attr_input_value($scope0_id, "a", input.text, 0, 1, $scope0_reason, 0)} name=text>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}</form>`);
	_if(() => {
		if (input.created) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.created, (created) => {
				const $scope2_id = _scope_id();
				let value = created;
				_html(`<button>${_text_mark($scope2_id, "b", value)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_filled_guard($scope0_reason, 1) && _patch_let($scope2_id, "a1", value);
				_scope($scope2_id, { e: value });
			}, 1, 0, 0, 0, $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a2");
			_write_if($scope0_reason, 1) && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["a3"], $scope0_reason, 1);
	_scope($scope0_id, {});
}, 1);
