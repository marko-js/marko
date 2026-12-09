// tags/wrapper.marko
const $template = "<div><!></div>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<div><!></div>" });
var wrapper_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	["a5"],
	["a>", $setup$1]
];
_shells({
	a4: "a4 a3;b%;<!><!><!>",
	a: [$setup, `;${((_w0) => `/${_w0}& b`)("D%l")};${((_w0) => `${_w0}<button>+</button>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrapper_default({ content: _content("a4", () => {
		_scope_reason();
		const $scope1_id = _scope_id(), $fg__input_label = _filled_guard($scope0_reason, 0);
		const shout = input.label + "!";
		$fg__input_label && _patch_write($scope1_id, "xc", shout, !_server_guard($scope0_reason, 0));
		_if(() => {}, $scope1_id, "a", 1, 1, 0, 0, 1);
		$fg__input_label && _patch_render($scope1_id, "a0", "c");
		$cg__input_label && _patch_render($scope1_id, "a1");
		_patch_render($scope1_id, "a2", $fg__input_label && "c");
		_subscribe($count__closures, _subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, {
			c: shout,
			_: _scope_with_id($scope0_id)
		}), $cg__input_label && "a1"), "a3");
	}, $scope0_id, 0) });
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a5");
	_patch_let($scope0_id, "a6", count);
	_scope($scope0_id, {
		f: count,
		g: _write_if($scope0_reason, 0) && _unfilled_if($scope0_reason, 0) && $input_label__closures,
		h: $count__closures,
		a: _existing_scope($childScope)
	});
}, 1);
