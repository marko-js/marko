// tags/card.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/card.marko": "__tests__/tags/card.marko;D%;<div><!></div>" });
var card_default = _template("__tests__/tags/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/card.marko", 0);
});

// template.marko
const $template = "<main><!></main>";
const $walks = " D%l";
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content; ; ",
	"__tests__/template.marko": "__tests__/template.marko; D%;<main><!></main>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_title = _client_guard($scope0_reason, 0), $wg__input_title = _write_guard($scope0_reason, 0), $wi__input_title = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_title__closures = new Set();
	_html(`<main${_attr_class(input.title, $scope0_id, "#main/0", $scope0_reason, 0)}>`);
	_dynamic_tag($scope0_id, "#text/1", globalThis.__PATCH_TAG_NATIVE__ ? "b" : card_default, {}, 2, _content_resume("__tests__/template.marko_1*content", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(_text_mark($scope1_id, "#text/0", input.title, $wg__input_title * 2, $scope0_reason, 0));
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "__tests__/template.marko_1_input_title#0:4/subscribe", $cg__input_title);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_title__closures, _scope($scope1_id, { _: $wi__input_title && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:6"), $cg__input_title && "__tests__/template.marko_1_input_title#0:4/subscribe", $wg__input_title);
		$wg__input_title || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => $scope0_page ? [{ input_title: input.title }] : []), 0, 0, 0, 0, 0, void 0, 0, 0, "__tests__/template.marko_1*content");
	_html(`</main>${_el_mark($scope0_id, "#main/0", $wg__input_title)}`);
	_scope($scope0_id, { "ClosureScopes:input_title/5": $wi__input_title && $input_title__closures }, "__tests__/template.marko", 0) || _filled_guard($scope0_reason, 0) && _client_branch_if("__tests__/template.marko_1*content", $scope0_id) && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_title#4/subscribers", "input_title");
}, 1);
