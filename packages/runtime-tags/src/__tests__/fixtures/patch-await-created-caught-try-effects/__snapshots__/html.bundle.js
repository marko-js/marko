// template.marko
function fail() {
	throw new Error("failed");
}
_shells({
	a6: "a6 !a2;D ;<b> </b>",
	a0: "a0 !a1",
	a5: [[[[
		"Tb",
		"a6",
		"a0"
	]]], ";D l%;<p> </p><!><!>"],
	a: "a; b%;<output></output><!><!>",
	a3: [[[["Pa", "a5"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_promise = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<output></output>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.promise, (value) => {
				const $scope2_id = _scope_id();
				_html(`<p>${_text_mark($scope2_id, "a", value, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
				_try($scope2_id, "b", () => {
					_scope_reason();
					const $scope4_id = _scope_id();
					_html(`<b>${_text_mark($scope4_id, "a", fail(), 0, 0, 0)}</b>`);
					_script($scope4_id, "a2", 0);
					_scope($scope4_id, { _: _scope_with_id($scope2_id) });
					_resume_branch($scope4_id);
				}, void 0, () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					_html("<i>caught</i>");
					_script($scope3_id, "a1", 0);
					_scope($scope3_id, { _: _scope_with_id($scope2_id) });
				}, 0, "a0", "a6");
				_scope($scope2_id, {});
			}, 1, 0, 0, $scope0_reason, 1);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a4");
			_scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	$fg__input_promise && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a4", "f");
	_scope($scope0_id, { f: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.promise }) || $fg__input_promise && $ui__input_show && _patch_write($scope0_id, "xf", input.promise, !_server_guard($scope0_reason, 1));
}, 1);
