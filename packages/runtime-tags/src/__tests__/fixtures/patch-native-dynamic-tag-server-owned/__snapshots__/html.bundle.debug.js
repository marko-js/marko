// template.marko
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1; ; ",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b D ;<!><!><button> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label = _write_guard($scope0_reason, 2), $ui__input_on__OR__input_label = _unfilled_if($scope0_reason, 0), $ui__input_label = _unfilled_if($scope0_reason, 2), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_label = _filled_guard($scope0_reason, 2), $cg__input_on = _client_guard($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = new Set();
	let count = 0;
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? "section" : "article", { class: input.label }, 1, _content("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(_text_mark($scope1_id, "#text/0", input.label, $wg__input_label * 2, $scope0_reason, 2));
		$cg__input_label && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_label#2");
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), $cg__input_label && "__tests__/template.marko/subscribe/input_label#2", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, $scope0_id, 0), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html(`<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	(!$cg__input_on || !$cg__input_label) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+input_label#4", (($fg__input_on ? " input_on" : "") + ($fg__input_label ? " input_label" : "")).slice(1), $scope0_reason, 0);
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count);
	_scope($scope0_id, {
		input_on: $wi__input_label && $ui__input_on__OR__input_label && input.on,
		input_label: _write_if($scope0_reason, 1) && ($ui__input_on__OR__input_label || $ui__input_label) && input.label,
		count,
		"ClosureScopes:input_label/9": $wi__input_label && $input_label__closures
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_label: ["input.label"],
		count: "1:6"
	}) || ($fg__input_on && $ui__input_label && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 1)), $fg__input_label && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_label", input.label, !_server_guard($scope0_reason, 2)) && $cg__input_on && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_label#5", "input_label"));
}, 1);
