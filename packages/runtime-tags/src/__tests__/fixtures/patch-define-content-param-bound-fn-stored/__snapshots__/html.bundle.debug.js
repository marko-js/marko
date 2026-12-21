// template.marko
const $Box_content__walks = "b%c";
const $Box_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<output id=out></output>${_w0}<!>`)($Box_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Box_content__walks);
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko": `__tests__/template.marko;${((_w0) => `b/${_w0}&b`)($Box_content__walks)};${((_w0) => `<output id=out></output>${_w0}<!>`)($Box_content__template)}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Box = { content: _content("__tests__/template.marko/content#1", ({ title, content }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__title = _filled_guard($scope1_reason, 1), $fg__content = _filled_guard($scope1_reason, 2);
		$fg__title && _patch_write($scope1_id, "PatchMarkedWrite:title", title, !_server_guard($scope1_reason, 1));
		_dynamic_tag($scope1_id, "#text/0", content, { fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "__tests__/template.marko/fn/$fn#0", $scope1_id) }, 1, 0, 0, _write_guard($scope1_reason, 0), $scope1_reason, 0, 0, 2);
		_patch_render($scope1_id, "__tests__/template.marko/setup/title+content#4", (($fg__title ? " title" : "") + ($fg__content ? " content" : "")).slice(1), $scope1_reason, 0);
		_scope($scope1_id, {
			title,
			content: _write_if($scope1_reason, 1) && _unfilled_if($scope1_reason, 0) && content
		}, "__tests__/template.marko", "2:2", {
			title: "2:15",
			content: "2:22"
		}) || $fg__content && _unfilled_if($scope1_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:content", content, 1);
	}, $scope0_id) };
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 3);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 1);
	Box.content({
		title: input.title,
		content: _content_resume("__tests__/template.marko/content#2", ({ fn }) => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_patch_write($scope2_id, "PatchMarkedWrite:fn", fn);
			_html(`<button class=call>call</button>${_el_mark($scope2_id, "#button/0")}<pre></pre>${_el_mark($scope2_id, "#pre/1")}`);
			_script($scope2_id, "__tests__/template.marko/effect/fn#3", 1, 1);
			_scope($scope2_id, { fn }, "__tests__/template.marko", "5:2", { fn: "5:8" });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
