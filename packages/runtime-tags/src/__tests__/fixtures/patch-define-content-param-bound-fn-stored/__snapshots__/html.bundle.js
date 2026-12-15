// template.marko
const $Box_content__walks = "b%c";
const $Box_content__template = "<!><!><!>";
_shells({
	a4: "a4",
	a: `a;${((_w0) => `b/${_w0}&b`)($Box_content__walks)};${((_w0) => `<output id=out></output>${_w0}<!>`)($Box_content__template)}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	const Box = { content: _content("a1", ({ title, content }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__title = _filled_guard($scope1_reason, 1), $fg__content = _filled_guard($scope1_reason, 2);
		$fg__title && _patch_write($scope1_id, "xd", title, !_server_guard($scope1_reason, 1));
		_dynamic_tag($scope1_id, "a", content, { fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + title;
		}, "a0", $scope1_id) }, 1, 0, 0, _write_guard($scope1_reason, 0), $scope1_reason, 0, 0, 2);
		_patch_render($scope1_id, "a2", (($fg__title ? " d" : "") + ($fg__content ? " e" : "")).slice(1), $scope1_reason, 0);
		_scope($scope1_id, {
			d: title,
			e: _write_if($scope1_reason, 1) && _unfilled_if($scope1_reason, 0) && content
		}) || $fg__content && _unfilled_if($scope1_reason, 1) && _patch_write($scope1_id, "xe", content, 1);
	}, $scope0_id) };
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 1);
	Box.content({
		title: input.title,
		content: _content_resume("a4", ({ fn }) => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_patch_write($scope2_id, "xe", fn);
			_html(`<button class=call>call</button>${_el_mark($scope2_id, "a")}<pre></pre>${_el_mark($scope2_id, "b")}`);
			_script($scope2_id, "a3", 1, 1);
			_scope($scope2_id, { e: fn });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
