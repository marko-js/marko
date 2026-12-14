// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content;D ;<b> </b>",
	"__tests__/template.marko": "__tests__/template.marko;b%b%;<!><!><!><!>",
	"__tests__/template.marko_2*shell": "__tests__/template.marko_2*shell;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 3), $wg__input_label = _write_guard($scope0_reason, 3), $ui__input_wrap__OR__input_tag__OR__input_named = _unfilled_if($scope0_reason, 1), $ui__input_tag = _unfilled_if($scope0_reason, 5), $cg__input_wrap__OR__input_tag__OR__input_named = _client_guard($scope0_reason, 1), $ui__input_wrap = _unfilled_if($scope0_reason, 4), $fg__input_tag = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_label__closures = new Set();
	const Inner = { content: _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.label, $wg__input_label, $scope0_reason, 3)}</b>`);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_label#0:4/subscribe", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_label && "__tests__/template.marko_1_input_label#0:4/subscribe", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => $scope0_page ? [{ input_label: input.label }] : []) };
	_if(() => {
		if (input.wrap) {
			const $scope2_id = _scope_id();
			_dynamic_tag($scope2_id, "#text/0", _client_renders($scope0_reason, 5) ? 0 : input.tag, { content: Inner }, 1, 0, 0, _write_guard($scope0_reason, 5), $scope0_reason, 5, 0, void 0, 0, 0, "__tests__/template.marko_1*content");
			!$cg__input_wrap__OR__input_tag__OR__input_named && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Inner", Inner);
			_client_guard($scope0_reason, 5) && _patch_render($scope2_id, "__tests__/template.marko_2_input_tag#0:6_Inner#0:8/setup");
			_write_if($scope0_reason, 0) && _scope($scope2_id, { _: _write_if($scope0_reason, 5) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["__tests__/template.marko_2*shell"], $scope0_reason, 4);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 6) ? 0 : input.named && Inner, { x: 1 }, 9, 0, 0, _write_guard($scope0_reason, 6), $scope0_reason, 6);
	$ui__input_wrap__OR__input_tag__OR__input_named && _patch_write($scope0_id, "PatchWrite:Inner", Inner, 1);
	$fg__input_tag && _client_guard($scope0_reason, 4) && _patch_render($scope0_id, "__tests__/template.marko_2_input_tag#0:6/setup", "input_tag");
	_client_guard($scope0_reason, 6) && _patch_render($scope0_id, "__tests__/template.marko_0_input_named#7_Inner#8/setup");
	_scope($scope0_id, {
		input_label: _write_if($scope0_reason, 1) && ($ui__input_wrap__OR__input_tag__OR__input_named || _unfilled_if($scope0_reason, 3)) && input.label,
		input_tag: _write_if($scope0_reason, 4) && ($ui__input_wrap || $ui__input_tag) && input.tag,
		Inner: ($ui__input_wrap__OR__input_tag__OR__input_named || $ui__input_tag || _unfilled_if($scope0_reason, 6)) && Inner,
		"ClosureScopes:input_label/10": _write_if($scope0_reason, 3) && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_label: ["input.label"],
		input_tag: ["input.tag"],
		Inner: "1:9"
	}) || (_filled_guard($scope0_reason, 3) && (_client_branch_if("__tests__/template.marko_1*content", $scope0_id) || $cg__input_wrap__OR__input_tag__OR__input_named || $ui__input_wrap__OR__input_tag__OR__input_named) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 3)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_label#4/subscribers", "input_label"), $fg__input_tag && $ui__input_wrap && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 5)));
}, 1);
