// template.marko
const $setup = [[
	["Pa", "a3"],
	[
		"Tb",
		"a4",
		"",
		"a2"
	],
	["Pd", "a7"]
]];
_shells({
	a7: "a7,",
	a4: "a4,",
	a3: "a3,",
	a: [$setup, ";b%b%b%b%;<!><!><!><!><!><!>"],
	a5: "a5;b%;<!><!><!>",
	a6: "a6,"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_n__closures = /* @__PURE__ */ new Set();
	_await($scope0_id, "a", input.p, (a) => {
		_scope_id();
	}, 1, 0, 0, $scope0_reason, 0);
	_try($scope0_id, "b", () => {
		_scope_reason();
		_scope_id();
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<em>loading</em>");
	}, void 0, "a2");
	_for_to(input.n, 0, 1, (i) => {
		const $scope3_id = _scope_id();
		_for_to(i, 0, 1, (j) => {
			_scope_id();
		}, 0, $scope3_id, "a", 1, 1, 1, 0, 0, "a6", $scope0_reason, 1);
		_scope($scope3_id, {});
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "a5", $scope0_reason, 1);
	_await($scope0_id, "d", input.p, (b) => {
		const $scope5_id = _scope_id();
		_script($scope5_id, "a0", 0, _filled_guard($scope0_reason, 1));
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope5_id, "a1", $cg__input_n);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_n__closures, _scope($scope5_id, {}), $cg__input_n && "a1", 0);
		_resume_branch($scope5_id);
	}, 1, 0, 1, $scope0_reason, 0);
	_scope($scope0_id, {
		h: input.n,
		i: _write_if($scope0_reason, 1) && $input_n__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.n, !_server_guard($scope0_reason, 1));
}, 1);
