// tags/wrap.marko
const $template = "<section><!></section>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<section><!></section>" });
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<section>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</section>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a5: "a5 !a1;D bD l ;<div><button class=n>n</button><p class=j> </p><div class=e></div></div>",
	a: [$setup, `;${((_w0) => `/${_w0}&`)("D%l")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_a = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_a__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({ content: _content("a5", () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $fg__input_a = _filled_guard($scope0_reason, 0);
		let n = 0;
		_html(`<div><button class=n>n</button>${_el_mark($scope1_id, "a")}<p class=j>${_text_mark($scope1_id, "b", input.a + n)}</p><div class=e></div>${_el_mark($scope1_id, "c")}</div>`);
		_script($scope1_id, "a0", 1, $fg__input_a);
		_script($scope1_id, "a1");
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a2", $cg__input_a);
		!$cg__input_a && _patch_render($scope1_id, "a3", $fg__input_a && "^d");
		_patch_let($scope1_id, "a4", n);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_a__closures, _scope($scope1_id, {
			d: n,
			_: _scope_with_id($scope0_id)
		}), $cg__input_a && "a2");
	}, $scope0_id, 0) });
	_patch_child_end();
	_scope($scope0_id, {
		d: input.a,
		e: _write_if($scope0_reason, 0) && $input_a__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.a, !_server_guard($scope0_reason, 0));
}, 1);
