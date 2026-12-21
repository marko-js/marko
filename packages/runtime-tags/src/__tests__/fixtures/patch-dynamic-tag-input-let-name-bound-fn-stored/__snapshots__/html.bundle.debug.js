// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !;b%;<output id=out></output><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Show = { content: _content_resume("__tests__/template.marko/content#1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}<pre></pre>${_el_mark($scope1_id, "#pre/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect/fn#2");
		_scope($scope1_id, { fn }, "__tests__/template.marko", "2:2", { fn: "2:16" });
	}, $scope0_id) };
	let Tag = Show;
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : Tag, { fn: _resume_scoped(() => {
		document.getElementById("out").textContent = "v:" + input.title;
	}, "__tests__/template.marko/fn/$fn#0", $scope0_id) });
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title+Tag#4", $fg__input_title && "input_title");
	_patch_let($scope0_id, "__tests__/template.marko/fill/Tag#3", Tag);
	_scope($scope0_id, {
		input_title: input.title,
		Tag: _write_if($scope0_reason, 0) && Tag
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		Tag: "11:6"
	}) || $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 0));
}, 1);
