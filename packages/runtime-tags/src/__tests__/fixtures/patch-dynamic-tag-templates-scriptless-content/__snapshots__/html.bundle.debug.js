// tags/bold.marko
const $template$2 = "<b> </b>";
const $walks$2 = "D l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/bold.marko": "__tests__/tags/bold.marko;D ;<b> </b>" });
var bold_default = _template("__tests__/tags/bold.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	_scope($scope0_id, {}, "__tests__/tags/bold.marko", 0);
});

// tags/italic.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/italic.marko": "__tests__/tags/italic.marko;D ;<i> </i>" });
var italic_default = _template("__tests__/tags/italic.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.label, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/italic.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;b%;<!><!><!>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_bold = _client_guard($scope0_reason, 5), $wg__input_bold__OR__input_label = _write_guard($scope0_reason, 2), $cg__input_label = _client_guard($scope0_reason, 6), $wi__input_tag__OR__input_bold__OR__input_label = _write_if($scope0_reason, 3), $ui__input_bold__OR__input_label = _unfilled_if($scope0_reason, 2), $ui__input_tag__OR__input_label = _unfilled_if($scope0_reason, 1), $ui__input_tag__OR__input_bold = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_bold__closures = new Set();
	const $input_label__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", input.tag, {}, 10, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 2) ? 0 : input.bold ? bold_default : italic_default, { label: input.label }, 1, 0, 0, $wg__input_bold__OR__input_label, $scope0_reason, 2);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_bold#1");
		_unfilled_if($scope0_reason, 6) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_label#2");
		_patch_render($scope1_id, "__tests__/template.marko/setup/input_bold+input_label#5", ((_filled_guard($scope0_reason, 5) ? " ^input_bold" : "") + (_filled_guard($scope0_reason, 6) ? " ^input_label" : "")).slice(1), $scope0_reason, 2);
		$wi__input_tag__OR__input_bold__OR__input_label && _subscribe(_unfilled_if($scope0_reason, 6) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 5) && $input_bold__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:4"), $cg__input_bold && "__tests__/template.marko/subscribe/input_bold#1", $wg__input_bold__OR__input_label), $cg__input_label && "__tests__/template.marko/subscribe/input_label#2", $wg__input_bold__OR__input_label);
		$wg__input_bold__OR__input_label || $wi__input_tag__OR__input_bold__OR__input_label && _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_bold", input.bold) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_bold#3", "input_bold"), _filled_guard($scope0_reason, 6) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#4", "input_label")), {
		input_label: input.label,
		input_bold: input.bold
	})]), 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	_scope($scope0_id, {
		input_bold: _write_if($scope0_reason, 1) && ($ui__input_tag__OR__input_label || $ui__input_bold__OR__input_label) && input.bold,
		input_label: _write_if($scope0_reason, 0) && ($ui__input_tag__OR__input_bold || $ui__input_bold__OR__input_label) && input.label,
		"ClosureScopes:input_bold/6": _write_if($scope0_reason, 5) && $input_bold__closures,
		"ClosureScopes:input_label/7": _write_if($scope0_reason, 6) && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_bold: ["input.bold"],
		input_label: ["input.label"]
	}) || (_filled_guard($scope0_reason, 5) && $ui__input_tag__OR__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_bold", input.bold, !_server_guard($scope0_reason, 5)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_bold#3", "input_bold"), _filled_guard($scope0_reason, 6) && $ui__input_tag__OR__input_bold && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 6)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#4", "input_label"));
}, 1);
