// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const p = Promise.resolve("v");
const q = Promise.resolve("w");
const $setup = [[["PatchAwaitBody:#text/0", "__tests__/template.marko_1*content"]]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content,",
	"__tests__/template.marko_1*content": [[[[
		"PatchAwaitBody:#text/0",
		"__tests__/template.marko_2*content",
		"1"
	]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_n__closures = new Set();
	_await($scope0_id, "#text/0", p, (v) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "#text/0", q, (w) => {
			const $scope2_id = _scope_id(), $fg__input_n = _filled_guard($scope0_reason, 0);
			const twice = input.n * 2;
			$fg__input_n && _patch_write($scope2_id, "PatchMarkedWrite:twice", twice, !_server_guard($scope0_reason, 0));
			_patch_write($scope2_id, "PatchWrite:w", w, 1);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_n#0:3/subscribe", $cg__input_n);
			_script($scope2_id, "__tests__/template.marko_2_v#1:2_w#1_twice#2", 0, $fg__input_n, $fg__input_n && "twice", "__tests__/template.marko_2_v#1:2_w#1_twice#2/setup", $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope2_id, {
				w,
				twice
			}, "__tests__/template.marko", "4:4", {
				w: "4:10",
				twice: "5:12"
			}), $cg__input_n && "__tests__/template.marko_2_input_n#0:3/subscribe", 0);
			_resume_branch($scope2_id);
		}, 1, 0, 1, 0, 0, 0, 1);
		_patch_write($scope1_id, "PatchWrite:v", v, 1);
		_scope($scope1_id, { v }, "__tests__/template.marko", "3:2", { v: "3:8" });
	}, 1, 0, 1, 0, 0, 0);
	_scope($scope0_id, { "ClosureScopes:input_n/4": _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_n__closures }, "__tests__/template.marko", 0);
}, 1);
