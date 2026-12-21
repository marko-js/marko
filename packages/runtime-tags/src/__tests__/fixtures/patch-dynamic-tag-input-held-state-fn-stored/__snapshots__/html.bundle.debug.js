// template.marko
const $template = "<output id=out></output><!><p> </p>";
const $walks = "b%bD l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !;b%bD ;<output id=out></output><!><p> </p>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_on = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<output id=out></output>");
	const Show = { content: _content_resume("__tests__/template.marko/content#1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button>call</button>${_el_mark($scope1_id, "#button/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect/fn#2");
		_scope($scope1_id, { fn }, "__tests__/template.marko", "3:2", { fn: "3:16" });
	}, $scope0_id) };
	const inc = _resume_scoped(() => {
		count++;
		document.getElementById("out").textContent = "v:" + count;
	}, "__tests__/template.marko/fn/$inc#0", $scope0_id);
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, { fn: inc });
	_html(`<p>${_text_mark($scope0_id, "#text/1", input.title, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</p>`);
	_patch_write($scope0_id, "PatchWrite:Show", Show, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_on+Show+inc#4", $fg__input_on && "input_on");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#3", count);
	_scope($scope0_id, {
		input_on: input.on,
		count,
		Show,
		inc: _write_if($scope0_reason, 0) && inc
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		count: "2:6",
		Show: "3:9",
		inc: "9:8"
	}) || $fg__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 0));
}, 1);
