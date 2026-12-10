// template.marko
const $template = "<button> </button><main><!></main>";
const $walks = " D lD%l";
const $setup = [[[
	"PatchTryBody:#text/2",
	"__tests__/template.marko_2*content",
	"",
	"__tests__/template.marko_1*content"
]], ["__tests__/template.marko_0"]];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content;D ;<em> </em>",
	"__tests__/template.marko_2*content": [[[["PatchAwaitBody:#text/0", "__tests__/template.marko_4*content"]]], ";b%;<!><!><!>"],
	"__tests__/template.marko": [$setup, "; D lD%;<button> </button><main><!></main>"]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_flag = _write_guard($scope0_reason, 0), $wi__input_flag = _write_if($scope0_reason, 0), $wi__input_outer = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_flag__closures = new Set();
	const $input_outer__closures = new Set();
	let count = 0;
	_html(`<button>${_text_mark($scope0_id, "#text/1", count)}</button>${_el_mark($scope0_id, "#button/0")}<main>`);
	_try($scope0_id, "#text/2", () => {
		const $scope2_reason = _scope_reason();
		const $scope2_id = _scope_id();
		_await($scope2_id, "#text/0", input.outer, (v) => {
			const $scope4_id = _scope_id();
			_html(`<em>${_text_mark($scope4_id, "#text/0", v, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</em>`);
			_scope($scope4_id, {}, "__tests__/template.marko", "5:6");
		}, 1, 0, 1, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "__tests__/template.marko_2_input_outer#0:6/subscribe", 1);
		$wi__input_outer && _subscribe(_unfilled_if($scope0_reason, 1) && $input_outer__closures, _scope($scope2_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "4:4"), _client_guard($scope0_reason, 1) && "__tests__/template.marko_2_input_outer#0:6/subscribe", 0);
		$wi__input_outer && _resume_branch($scope2_id);
	}, () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_html("<p>loading</p>");
		_if(() => {
			if (input.flag) {
				const $scope3_id = _scope_id();
				_html("<b>ph</b>");
				_script($scope3_id, "__tests__/template.marko_3", 0);
				$wi__input_flag && _scope($scope3_id, {}, "__tests__/template.marko", "10:8");
				return 0;
			}
		}, $scope1_id, "#text/0", $wg__input_flag, $wg__input_flag, 0, 0, 1);
		_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_flag#0:5/subscribe");
		_subscribe($wi__input_flag && $input_flag__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "8:6"), "__tests__/template.marko_1_input_flag#0:5/subscribe", $wg__input_flag);
	}, void 0, "__tests__/template.marko_1*content");
	_html("</main>");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_count#7/fill", count);
	_scope($scope0_id, {
		input_flag: input.flag,
		count,
		"ClosureScopes:input_flag/8": $wi__input_flag && $input_flag__closures,
		"ClosureScopes:input_outer/9": $wi__input_outer && _unfilled_if($scope0_reason, 1) && $input_outer__closures
	}, "__tests__/template.marko", 0, {
		input_flag: ["input.flag"],
		count: "1:6"
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_flag", input.flag, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_flag#5/subscribers", "input_flag");
}, 1);
