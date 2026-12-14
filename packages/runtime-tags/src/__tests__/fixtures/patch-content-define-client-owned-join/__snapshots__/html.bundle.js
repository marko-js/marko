// template.marko
const $Label_content__walks = "D l";
const $Label_content__template = "<p> </p>";
_shells({ a: `a a>!a3;${((_w0) => `/${_w0}& b`)($Label_content__walks)};${((_w0) => `${_w0}<button>+</button>`)($Label_content__template)}` });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_suffix = _updates_from($scope0_reason, 0), $wi__input_suffix = _write_if($scope0_reason, 0), $cg__input_suffix = _client_guard($scope0_reason, 0), $wg__input_suffix = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_suffix__closures = /* @__PURE__ */ new Set();
	let count = 0;
	const Label = { content: _content("a0", ({ n }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__n = _write_guard($scope1_reason, 0);
		_html(`<p>${_text_mark($scope1_id, "a", n + input.suffix, $wg__input_suffix || $wg__n, (1 | $uf__input_suffix) << 1, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && $cg__input_suffix && _patch_subscribe($scope1_id, "a1");
		_patch_render($scope1_id, "a2", _filled_guard($scope0_reason, 0) && "^e", (1 | $uf__input_suffix) << 1, 0);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_suffix__closures, _scope($scope1_id, {
			d: $wi__input_suffix && n,
			_: ($wi__input_suffix || _write_if($scope1_reason, 0)) && _scope_with_id($scope0_id)
		}), $cg__input_suffix && "a1", $wg__input_suffix || $wg__n);
		$wg__input_suffix || $wg__n || _resume_branch($scope1_id);
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Label.content({ n: count });
	_patch_child_end();
	_html(`<button>+</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a3");
	_patch_let($scope0_id, "a4", count);
	_scope($scope0_id, {
		e: input.suffix,
		f: count,
		g: $wi__input_suffix && $input_suffix__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.suffix, !_server_guard($scope0_reason, 0));
}, 1);
