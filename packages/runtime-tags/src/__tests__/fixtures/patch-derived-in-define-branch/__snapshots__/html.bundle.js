// template.marko
const $Show_content__walks = "b%c";
const $Show_content__template = "<!><!><!>";
_shells({ a: `a a>a3!a4;${((_w0) => `b/${_w0}& b`)($Show_content__walks)};${((_w0) => `<!>${_w0}<button>+</button>`)($Show_content__template)}` });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $count__closures = /* @__PURE__ */ new Set();
	let count = 0;
	const Show = { content: _content("a0", ({ value }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $fg__value = _filled_guard($scope1_reason, 0);
		_if(() => {}, $scope1_id, "a", 1, 1, 0, 0, 1);
		$fg__value && _patch_render($scope1_id, "a1", "d");
		_patch_render($scope1_id, "a2", $fg__value && "d");
		_subscribe($count__closures, _scope($scope1_id, {
			d: value,
			_: _scope_with_id($scope0_id)
		}), "a3") || $fg__value && _patch_write($scope1_id, "xd", value, !_server_guard($scope1_reason, 0));
	}, $scope0_id) };
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Show.content({ value: input.label });
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", count);
	_scope($scope0_id, {
		f: count,
		g: $count__closures,
		a: _existing_scope($childScope)
	});
}, 1);
