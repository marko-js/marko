// template.marko
const $template = "<button class=inc> </button><section></section>";
const $walks = " D l b";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": "__tests__/template.marko/content#1",
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; D l ;<button class=inc> </button><section></section>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_rec_name = _client_guard($scope0_reason, 1), $wg__input_rec_name = _write_guard($scope0_reason, 1), $ui__input_on = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_rec_name__closures = new Set();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	const frag = { content: _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<em>${_text_mark($scope1_id, "#text/0", input.rec.name, $wg__input_rec_name, $scope0_reason, 1)}</em>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_rec_name#2", $cg__input_rec_name);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_rec_name__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "3:2"), $cg__input_rec_name && "__tests__/template.marko/subscribe/input_rec_name#2", $wg__input_rec_name);
		$wg__input_rec_name || _resume_branch($scope1_id);
	}, $scope0_id) };
	_html("<section>");
	_attr_content("#section/2", $scope0_id, input.on ? frag.content : null, 0, 1, $scope0_reason, 2);
	_html(`</section>${_el_mark($scope0_id, "#section/2", _write_guard($scope0_reason, 2))}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$ui__input_on && _patch_write($scope0_id, "PatchWrite:frag_content", frag.content, 1);
	_client_guard($scope0_reason, 2) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+frag_content#4");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#3", n);
	_scope($scope0_id, {
		input_rec_name: _write_if($scope0_reason, 2) && ($ui__input_on || _unfilled_if($scope0_reason, 1)) && input.rec?.name,
		n,
		frag_content: $ui__input_on && frag.content,
		"ClosureScopes:input_rec_name/12": _write_if($scope0_reason, 1) && $input_rec_name__closures
	}, "__tests__/template.marko", 0, {
		input_rec_name: ["input.rec.name"],
		n: "1:6",
		frag_content: ["frag.content", "3:9"]
	}) || _filled_guard($scope0_reason, 1) && $ui__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_rec_name", input.rec?.name, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_rec_name#5", "input_rec_name");
}, 1);
