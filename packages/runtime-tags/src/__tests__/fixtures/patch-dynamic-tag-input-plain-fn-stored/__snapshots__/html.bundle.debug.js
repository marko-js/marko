// template.marko
const $template = "<output id=out></output><!><p> </p>";
const $walks = "b%bD l";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": "__tests__/template.marko;b%bD ;<output id=out></output><!><p> </p>"
});
function $fn() {
	document.getElementById("out").textContent = "v";
}
_resume("__tests__/template.marko/fn/$fn#0", $fn);
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Show = { content: _content_resume("__tests__/template.marko/content#1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "PatchMarkedWrite:fn", fn);
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}<pre></pre>${_el_mark($scope1_id, "#pre/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect/fn#2", 1, 1);
		_scope($scope1_id, { fn }, "__tests__/template.marko", "2:2", { fn: "2:16" });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, { fn: $fn }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:Show", Show, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+Show#3");
	_scope($scope0_id, { Show: $ui__input_on && Show }, "__tests__/template.marko", 0, { Show: "2:9" });
}, 1);
