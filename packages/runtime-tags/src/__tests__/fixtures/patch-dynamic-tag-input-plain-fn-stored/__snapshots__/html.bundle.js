// template.marko
_shells({
	a1: "a1",
	a: "a;b%bD ;<output id=out></output><!><p> </p>"
});
function $fn() {
	document.getElementById("out").textContent = "v";
}
_resume("a0", $fn);
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_on = _unfilled_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Show = { content: _content_resume("a1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_patch_write($scope1_id, "xe", fn);
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a2", 1, 1);
		_scope($scope1_id, { e: fn });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, { fn: $fn }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html(`<p>${_text_mark($scope0_id, "b", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	$ui__input_on && _patch_write($scope0_id, "wg", Show, 1);
	_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a3");
	_scope($scope0_id, { g: $ui__input_on && Show });
}, 1);
