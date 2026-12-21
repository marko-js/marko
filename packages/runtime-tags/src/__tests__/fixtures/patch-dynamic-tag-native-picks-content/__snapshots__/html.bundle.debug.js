// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2;D ;<i> </i>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;D ;<b> </b>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_text = _client_guard($scope0_reason, 4), $wg__input_text = _write_guard($scope0_reason, 4), $wi__input_text__OR__input_tag__OR__input_long = _write_if($scope0_reason, 3), $ui__input_text__OR__input_tag__OR__input_long = _unfilled_if($scope0_reason, 3), $fg__input_text = _filled_guard($scope0_reason, 4), $fg__input_tag = _filled_guard($scope0_reason, 5), $fg__input_long = _filled_guard($scope0_reason, 6), $wi__input_text = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_text__closures = new Set();
	const Short = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.text, $wg__input_text, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_text#1", $cg__input_text);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_text__closures, _scope($scope1_id, { _: $wi__input_text__OR__input_tag__OR__input_long && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_text && "__tests__/template.marko/subscribe/input_text#1", $wg__input_text);
		$wg__input_text || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_text", input.text) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_text#5", "input_text"), { input_text: input.text })]) };
	const Long = { content: _content_resume("__tests__/template.marko/content#2", () => {
		const $scope2_id = _scope_id();
		const $scope2_reason = _scope_reason();
		_html(`<i>${_text_mark($scope2_id, "#text/0", input.text, $wg__input_text, $scope0_reason, 4)}</i>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_text#3", $cg__input_text);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_text__closures, _scope($scope2_id, {
			_: $wi__input_text__OR__input_tag__OR__input_long && _scope_with_id($scope0_id),
			"ClosureSignalIndex:input_text/9": $wi__input_text && 1
		}, "__tests__/template.marko", "2:2"), $cg__input_text && "__tests__/template.marko/subscribe/input_text#3", $wg__input_text);
		$wg__input_text || _resume_branch($scope2_id);
	}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_text", input.text) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_text#5", "input_text"), { input_text: input.text })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.tag, { content: input.long ? Long : input.text && Short }, 1, 0, 0, _write_guard($scope0_reason, 3), $scope0_reason, 3, 0, 5);
	$ui__input_text__OR__input_tag__OR__input_long && _patch_write($scope0_id, "PatchWrite:Short", Short, 1);
	$ui__input_text__OR__input_tag__OR__input_long && _patch_write($scope0_id, "PatchWrite:Long", Long, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_text+input_tag+input_long+Short+Long#4", (($fg__input_text ? " input_text" : "") + ($fg__input_tag ? " input_tag" : "") + ($fg__input_long ? " input_long" : "")).slice(1), $scope0_reason, 3);
	_scope($scope0_id, {
		input_text: _write_if($scope0_reason, 2) && ($ui__input_text__OR__input_tag__OR__input_long || _unfilled_if($scope0_reason, 4)) && input.text,
		input_tag: _write_if($scope0_reason, 1) && $ui__input_text__OR__input_tag__OR__input_long && input.tag,
		input_long: _write_if($scope0_reason, 0) && $ui__input_text__OR__input_tag__OR__input_long && input.long,
		Short: $ui__input_text__OR__input_tag__OR__input_long && Short,
		Long: $ui__input_text__OR__input_tag__OR__input_long && Long,
		"ClosureScopes:input_text/9": $wi__input_text && $input_text__closures
	}, "__tests__/template.marko", 0, {
		input_text: ["input.text"],
		input_tag: ["input.tag"],
		input_long: ["input.long"],
		Short: "1:9",
		Long: "2:9"
	}) || ($fg__input_text && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_text", input.text, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_text#5", "input_text"), $fg__input_tag && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_tag", input.tag, !_server_guard($scope0_reason, 5)), $fg__input_long && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "PatchMarkedWrite:input_long", input.long, !_server_guard($scope0_reason, 6)));
}, 1);
