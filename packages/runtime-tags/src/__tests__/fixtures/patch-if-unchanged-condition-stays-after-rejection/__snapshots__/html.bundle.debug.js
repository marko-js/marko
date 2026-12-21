// template.marko
const $template = "<main></main>";
const $walks = " b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko; ;<main></main>",
	"__tests__/template.marko/shell#0": "__tests__/template.marko/shell#0;D ;<b> </b>",
	"__tests__/template.marko/shell#2": "__tests__/template.marko/shell#2;D ;<i> </i>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_title = _write_guard($scope0_reason, 0), $cg__input_title = _client_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<main>");
	_if(() => {
		if (globalThis.__PATCH_BRANCH_STAYS__) {
			const $scope1_id = _scope_id();
			_html(`<b>${_text_mark($scope1_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 0)}</b>`);
			$cg__input_title && _patch_render($scope1_id, "__tests__/template.marko/setup/input_title#1");
			_scope($scope1_id, { _: $wi__input_title && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4");
			return 0;
		} else {
			const $scope2_id = _scope_id();
			_html(`<i>${_text_mark($scope2_id, "#text/0", input.title, $wg__input_title, $scope0_reason, 0)}</i>`);
			$cg__input_title && _patch_render($scope2_id, "__tests__/template.marko/setup/input_title#3");
			_scope($scope2_id, { _: $wi__input_title && _scope_with_id($scope0_id) }, "__tests__/template.marko", "5:4");
			return 1;
		}
	}, $scope0_id, "#main/0", 1, 0, 1, 0, 0, ["__tests__/template.marko/shell#0", "__tests__/template.marko/shell#2"], 0, 0);
	_html("</main>");
}, 1);
