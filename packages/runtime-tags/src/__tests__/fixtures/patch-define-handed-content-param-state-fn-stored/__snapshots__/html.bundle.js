// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ b: "b !;b%;<!><!><!>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 1;
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.content, { fn: _resume_scoped(() => {
		document.getElementById("out").textContent = "v:" + input.title + n;
	}, "b0", $scope0_id) });
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b1", (($fg__input_content ? " d" : "") + ($fg__input_title ? " e" : "")).slice(1));
	_patch_let($scope0_id, "b2", n);
	_scope($scope0_id, {
		d: input.content,
		e: input.title,
		f: n
	}) || ($fg__input_content && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1)), $fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_html("<output id=out></output>");
	const Body = { content: _content_resume("a0", ({ fn }) => {
		const $scope1_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 0);
		_scope_reason();
		_html(`<button class=call>call</button>${_el_mark($scope1_id, "a")}<pre></pre>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "a1", 1, $fg__input_label, $fg__input_label && "^d", "a2", (2 | _updates_from($scope0_reason, 0)) << 1, 0);
		_subscribe($wi__input_label && $input_label__closures, _scope($scope1_id, {
			e: fn,
			_: _scope_with_id($scope0_id)
		}), "a3");
	}, $scope0_id) };
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		content: Body,
		title: input.title
	});
	_patch_child_end();
	_scope($scope0_id, {
		d: input.label,
		g: $wi__input_label && $input_label__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a4", "d");
}, 1);
