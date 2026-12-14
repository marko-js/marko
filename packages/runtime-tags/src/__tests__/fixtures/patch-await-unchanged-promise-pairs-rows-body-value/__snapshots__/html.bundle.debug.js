// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content,",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_1*shell": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_2*content"]]], ";b%;<!><!><!>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_n = _client_guard($scope0_reason, 0), $wi__input_n = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_n__closures;
	_for_of([1, 2], (i) => {
		const $scope1_id = _scope_id();
		$input_n__closures ||= new Set();
		_await($scope1_id, "#text/0", resolveAfter(i, 1), (v) => {
			const $scope2_id = _scope_id(), $fg__input_n = _filled_guard($scope0_reason, 0);
			const t = input.n * v;
			$fg__input_n && _patch_write($scope2_id, "PatchMarkedWrite:t", t, !_server_guard($scope0_reason, 0));
			_patch_write($scope2_id, "PatchWrite:v", v, 1);
			_unfilled_if($scope0_reason, 0) && $cg__input_n && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_n#0:3/subscribe");
			_patch_render($scope2_id, "__tests__/template.marko_2_input_n#0:3_v#1/setup", $fg__input_n && "^^input_n", $scope0_reason, 0);
			_script($scope2_id, "__tests__/template.marko_2_v#1_t#3", 0, $fg__input_n, $fg__input_n && "t", "__tests__/template.marko_2_v#1_t#3/setup", $scope0_reason, 0);
			_subscribe(_unfilled_if($scope0_reason, 0) && $input_n__closures, _scope($scope2_id, {
				v,
				t
			}, "__tests__/template.marko", "3:4", {
				v: "3:10",
				t: "4:12"
			}), $cg__input_n && "__tests__/template.marko_2_input_n#0:3/subscribe", 0);
			_resume_branch($scope2_id);
		}, 1, 0, 0, 0, 0, 0);
		$wi__input_n && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", 0, 0);
	_scope($scope0_id, { "ClosureScopes:input_n/4": $wi__input_n && _unfilled_if($scope0_reason, 0) && $input_n__closures }, "__tests__/template.marko", 0);
}, 1);
