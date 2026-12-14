// template.marko
const $template = "<output id=out></output><!><!><!>";
const $walks = "b%b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_1*content": "__tests__/template.marko_1*content",
	"__tests__/template.marko": "__tests__/template.marko;b%b%;<output id=out></output><!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on__OR__input_title = _unfilled_if($scope0_reason, 0), $ui__input_on__OR__input_title__OR__input_tag = _unfilled_if($scope0_reason, 1), $fg__input_on = _filled_guard($scope0_reason, 2), $fg__input_title = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 3));
	_html("<output id=out></output>");
	const Show = { content: _content_resume("__tests__/template.marko_1*content", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "PatchMarkedWrite:fn", fn);
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}<pre></pre>${_el_mark($scope1_id, "#pre/1")}`);
		_script($scope1_id, "__tests__/template.marko_1_fn#4", 1, 1);
		_scope($scope1_id, { fn }, "__tests__/template.marko", "2:2", { fn: "2:16" });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, { fn: _bind_resume(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/template.marko_0/fn", $scope0_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_dynamic_tag($scope0_id, "#text/1", _client_renders($scope0_reason, 4) ? 0 : input.tag, { view: Show }, 9, 0, 0, _write_guard($scope0_reason, 4), $scope0_reason, 4);
	$ui__input_on__OR__input_title__OR__input_tag && _patch_write($scope0_id, "PatchWrite:Show", Show, 1);
	_client_guard($scope0_reason, 4) && _patch_render($scope0_id, "__tests__/template.marko_0_input_tag#6_Show#7/setup");
	_patch_render($scope0_id, "__tests__/template.marko_0_input_on#4_input_title#5_Show#7/setup", (($fg__input_on ? " input_on" : "") + ($fg__input_title ? " input_title" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_on: _write_if($scope0_reason, 3) && $ui__input_on__OR__input_title && input.on,
		input_title: input.title,
		Show: ($ui__input_on__OR__input_title__OR__input_tag || $ui__input_on__OR__input_title || _unfilled_if($scope0_reason, 4)) && Show
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_title: ["input.title"],
		Show: "2:9"
	}) || $fg__input_on && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 2));
}, 1);
