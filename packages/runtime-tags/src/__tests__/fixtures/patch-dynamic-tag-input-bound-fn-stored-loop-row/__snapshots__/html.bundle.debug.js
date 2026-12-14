// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko_2*content": "__tests__/template.marko_2*content",
	"__tests__/template.marko": "__tests__/template.marko;b%;<output id=out></output><!><!>",
	"__tests__/template.marko_1*shell": "__tests__/template.marko_1*shell;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_items__OR__input_on = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Show = { content: _content_resume("__tests__/template.marko_2*content", ({ fn }) => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_patch_write($scope2_id, "PatchMarkedWrite:fn", fn);
		_html(`<button class=call>call</button>${_el_mark($scope2_id, "#button/0")}<pre></pre>${_el_mark($scope2_id, "#pre/1")}`);
		_script($scope2_id, "__tests__/template.marko_2_fn#4", 1, 1);
		_scope($scope2_id, { fn }, "__tests__/template.marko", "2:2", { fn: "2:16" });
	}, $scope0_id) };
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 1);
		$fg__input_items && _patch_write($scope1_id, "PatchMarkedWrite:item", item, !_server_guard($scope0_reason, 1));
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, { fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + item;
		}, "__tests__/template.marko_1/fn", $scope1_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		!_client_guard($scope0_reason, 0) && _unfilled_if() && _patch_write($scope0_id, "PatchWrite:Show", Show);
		_patch_render($scope1_id, "__tests__/template.marko_1_input_on#0:4_Show#0:5_item#2/setup", ((_filled_guard($scope0_reason, 2) ? " ^input_on" : "") + ($fg__input_items ? " item" : "")).slice(1), $scope0_reason, 0);
		_scope($scope1_id, {
			item,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "11:2", { item: "11:6" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 1);
	$ui__input_items__OR__input_on && _patch_write($scope0_id, "PatchWrite:Show", Show, 1);
	$fg__input_on && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko_1_input_on#0:4/setup", "input_on");
	_scope($scope0_id, {
		input_on: _write_if($scope0_reason, 1) && $ui__input_items__OR__input_on && input.on,
		Show: $ui__input_items__OR__input_on && Show
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		Show: "2:9"
	}) || $fg__input_on && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 2));
}, 1);
