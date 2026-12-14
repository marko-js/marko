// tags/counter.marko
const $setup$2 = [[], ["b0"]];
_shells({ b: "b !b0; D ;<button class=call> </button>" });
var counter_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fmt = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let indexOf = 0;
	_html(`<button class=call>${_text_mark($scope0_id, "b", input.fmt(indexOf))}</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "b1", $fg__input_fmt && "e");
	_patch_let($scope0_id, "b2", indexOf);
	_scope($scope0_id, {
		e: input.fmt,
		f: indexOf
	}) || $fg__input_fmt && _patch_write($scope0_id, "xe", input.fmt, !_server_guard($scope0_reason, 0));
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_content = _filled_guard($scope0_reason, 1), $fg__input_title = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 2));
	_dynamic_tag($scope0_id, "a", input.content, { fmt: _bind_resume((value) => input.title + ":" + value, "c0", $scope0_id) }, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0, 0, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "c1", (($fg__input_content ? " d" : "") + ($fg__input_title ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && _unfilled_if($scope0_reason, 0) && input.content,
		e: input.title
	}) || $fg__input_content && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 1));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: [[
		[],
		[],
		["a>", $setup$2]
	]],
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_set_scope_reason($uf__input_title << 1 | $uf__input_title << 5);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	wrap_default({
		title: input.title,
		content: _content_resume("a0", ({ fmt }) => {
			_scope_reason();
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			counter_default({ fmt });
			_patch_child_end();
			_scope($scope1_id, { a: _existing_scope($childScope) });
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope2) });
}, 1);
