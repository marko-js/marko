// template.marko
const $template = "<output id=out></output><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !;b%;<output id=out></output><!><!>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_on = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 1;
	_html("<output id=out></output>");
	const Show = { content: _content_resume("__tests__/template.marko/content#1", ({ fn }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "#button/0")}<pre></pre>${_el_mark($scope1_id, "#pre/1")}`);
		_script($scope1_id, "__tests__/template.marko/effect/fn#2");
		_scope($scope1_id, { fn }, "__tests__/template.marko", "3:2", { fn: "3:16" });
	}, $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? Show : null, {
		fn: _resume_scoped(() => {
			document.getElementById("out").textContent = "v:" + input.title;
		}, "__tests__/template.marko/fn/$fn#0", $scope0_id),
		n
	});
	_patch_write($scope0_id, "PatchWrite:Show", Show, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_on+input_title+n+Show#4", (($fg__input_on ? " input_on" : "") + ($fg__input_title ? " input_title" : "")).slice(1));
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#3", n);
	_scope($scope0_id, {
		input_on: input.on,
		input_title: input.title,
		n: _write_if($scope0_reason, 0) && n,
		Show
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_title: ["input.title"],
		n: "2:6",
		Show: "3:9"
	}) || ($fg__input_on && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 1)), $fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 2)));
}, 1);
