// template.marko
const $template = "<main><!></main>";
const $walks = " D%l";
const $setup = [[[
	"PatchTryBody:#text/1",
	"__tests__/template.marko/shell#2",
	"__tests__/template.marko/content#1"
]]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, "; D%;<main><!></main>"],
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_title__closures = new Set();
	_html(`<main${_attr_class(input.title, $scope0_id, "#main/0", $scope0_reason, 0)}>`);
	_try($scope0_id, "#text/1", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (globalThis.__PATCH_TRY_BRANCH_SHOWN__) {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 0)}</b>`);
				_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_title#0", $cg__input_title);
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope2_id, { _: $wi__input_title && _scope_with_id($scope1_id) }, "__tests__/template.marko", "3:6"), $cg__input_title && "__tests__/template.marko/subscribe/input_title#0", $wg__input_title);
				$wg__input_title || _resume_branch($scope2_id);
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#3"], 0, 0);
		$wi__input_title && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4");
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html("caught");
	}, 0, "__tests__/template.marko/content#1", "__tests__/template.marko/shell#2");
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_title)}`);
	_scope($scope0_id, { "ClosureScopes:input_title/5": $wi__input_title && _unfilled_if($scope0_reason, 0) && $input_title__closures }, "__tests__/template.marko", 0);
}, 1);
