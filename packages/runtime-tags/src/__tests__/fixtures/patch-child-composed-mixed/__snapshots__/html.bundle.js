// tags/relay/tags/leaf/index.marko
const $template$1 = "<b> </b>";
const $setup$2 = [[]];
_shells({ c: "c;D ;<b> </b>" });
var leaf_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<b>${_text_mark($scope0_id, "a", input.text, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</b>`);
	_scope($scope0_id, {});
});

// tags/relay/index.marko
const $template = /*@__PURE__*/ ((_w0) => `<section>${_w0}</section>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `D/${_w0}&l`)("D l");
const $setup$1 = [
	[],
	[],
	["a>", $setup$2]
];
_shells({ b: [$setup$1, `;${((_w0) => `D/${_w0}&l`)("D l")};${((_w0) => `<section>${_w0}</section>`)($template$1)}`] });
var relay_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	leaf_default({ text: input.val });
	_patch_child_end();
	_html("</section>");
	_scope($scope0_id, { a: _existing_scope($childScope) });
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}& l`)($walks)};${((_w0) => `<main>${_w0}<button>+</button></main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_base = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<main>");
	_set_scope_reason(6);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	relay_default({ val: input.base + count });
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a0");
	!_client_guard($scope0_reason, 0) && _patch_render($scope0_id, "a1", $fg__input_base && "e");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, {
		e: input.base,
		f: count,
		a: _existing_scope($childScope)
	}) || $fg__input_base && _patch_write($scope0_id, "xe", input.base, !_server_guard($scope0_reason, 0));
}, 1);
