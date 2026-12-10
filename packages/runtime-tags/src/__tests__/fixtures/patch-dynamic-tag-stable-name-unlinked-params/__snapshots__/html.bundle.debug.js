// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content;b%;<!><!><!>",
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content,<b>R</b>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>",
	"__tests__/template.marko_3*shell": "__tests__/template.marko_3*shell;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const Row = { content: _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("<b>R</b>");
	}, $scope0_id) };
	const Box = { content: _content_resume("__tests__/template.marko_2*content", ({ show, content }) => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_if(() => {
			if (show) {
				const $scope3_id = _scope_id();
				_dynamic_tag($scope3_id, "#text/0", content, {}, 2, 0, 0, _write_guard($scope2_reason, 2));
				_write_if($scope2_reason, 0) && _scope($scope3_id, { _: _write_if($scope2_reason, 2) && _scope_with_id($scope2_id) }, "__tests__/template.marko", "2:33");
				return 0;
			}
		}, $scope2_id, "#text/0", 1, _write_guard($scope2_reason, 1), 1, 0, 0, ["__tests__/template.marko_3*shell"]);
		_write_if($scope2_reason, 1) && _scope($scope2_id, { content: _unfilled_if($scope2_reason, 1) && content }, "__tests__/template.marko", "2:2", { content: "2:21" });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : Box, {
		show: input.show,
		content: Row
	}, 9, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 0, 0);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:Row", Row, 1);
	$ui__input_show && _patch_write($scope0_id, "PatchWrite:Box", Box, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko_0_input_show#3_Row#4_Tag#11/setup");
	_scope($scope0_id, {
		Row: $ui__input_show && Row,
		Box: $ui__input_show && Box
	}, "__tests__/template.marko", 0, {
		Row: "1:9",
		Box: "2:9"
	});
}, 1);
