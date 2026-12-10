// template.marko
const $Pick_content__walks = "b%c";
const $Pick_content__template = "<!><!><!>";
_shells({
	a: `a a>!a5;${((_w0) => `b/${_w0}& b`)($Pick_content__walks)};${((_w0) => `<!>${_w0}<button>next</button>`)($Pick_content__template)}`,
	a2: "a2;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_items = _write_if($scope0_reason, 0), $wg__input_items = _write_guard($scope0_reason, 0), $cg__input_items = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_items__closures = /* @__PURE__ */ new Set();
	let sel = 0;
	const Pick = { content: _content("a3", ({ sel }) => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason(), $wg__sel = _write_guard($scope1_reason, 0), $wi__sel = _write_if($scope1_reason, 0);
		_for_of(input.items, (item, i) => {
			const $scope2_id = _scope_id(), $fg__input_items = _filled_guard($scope0_reason, 0);
			$fg__input_items && _patch_write($scope2_id, "xc", item, !_server_guard($scope0_reason, 0));
			_if(() => {
				if (i === sel) {
					const $scope3_id = _scope_id();
					_html(`<b>${_text_mark($scope3_id, "a", item, $wg__input_items)}</b>`);
					$cg__input_items && _patch_render($scope3_id, "a0");
					($wi__input_items || $wi__sel) && _scope($scope3_id, { _: $wi__input_items && _scope_with_id($scope2_id) });
					return 0;
				}
			}, $scope2_id, "a", $wg__input_items || $wg__sel, $wg__sel, 0, 0, 1);
			$fg__input_items && _patch_render($scope2_id, "a0", "c");
			_patch_render($scope2_id, "a1");
			($wi__input_items || $wi__sel) && _scope($scope2_id, {
				c: $wi__sel && item,
				M: i,
				_: _scope_with_id($scope1_id)
			});
		}, 0, $scope1_id, "a", 1, 1, 1, 0, 0, "a2", $scope0_reason, 0);
		$cg__input_items && _patch_render($scope1_id, "a4");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_items__closures, _scope($scope1_id, {
			d: $wi__input_items && sel,
			_: $wi__input_items && _scope_with_id($scope0_id)
		}), $cg__input_items && "a4");
	}, $scope0_id) };
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Pick.content({ sel });
	_patch_child_end();
	_html(`<button>next</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a5");
	_patch_let($scope0_id, "a6", sel);
	_scope($scope0_id, {
		f: sel,
		g: $wi__input_items && $input_items__closures,
		a: _existing_scope($childScope)
	});
}, 1);
