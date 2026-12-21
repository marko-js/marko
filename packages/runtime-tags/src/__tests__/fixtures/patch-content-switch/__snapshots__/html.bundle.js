// tags/widget/index.marko
const $template = "<section><!></section>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<section><!></section>" });
var widget_default = _template("b", (input) => {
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
	["a0"],
	["a>", $setup$1]
];
_shells({
	a1: "a1;b%;<!><!><!>",
	a: [$setup, `;${((_w0) => `D/${_w0}&%b l`)("D%l")};${((_w0) => `<main>${_w0}<!><button>+</button></main>`)($template)}`],
	a8: "a8;Db%;<i>B:<!></i>",
	a10: "a10,<b>A</b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_kind = _write_if($scope0_reason, 0), $cg__input_kind = _client_guard($scope0_reason, 0), $wg__input_kind = _write_guard($scope0_reason, 0), $wi__input_inner = _write_if($scope0_reason, 1), $wg__input_inner = _write_guard($scope0_reason, 1), $cg__input_inner = _client_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_kind__closures = /* @__PURE__ */ new Set();
	let $input_inner__closures;
	let open = true;
	_html("<main>");
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	widget_default({ content: _content("a1", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.kind === "a") {
				const $scope6_id = _scope_id();
				_html("<b>A</b>");
				$wi__input_kind && _scope($scope6_id, {});
				return 0;
			} else if (input.kind === "b") {
				const $scope2_id = _scope_id();
				_html(`<i>B:${_text_mark($scope2_id, "a", input.kind, $wg__input_kind * 2, $scope0_reason, 0)}</i>`);
				$cg__input_kind && _patch_render($scope2_id, "a3");
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_kind__closures, _scope($scope2_id, {
					_: $wi__input_kind && _scope_with_id($scope1_id),
					Ci: $wi__input_kind && 1
				}), $cg__input_kind && "a3", $wg__input_kind);
				$wg__input_kind || _resume_branch($scope2_id);
				return 1;
			}
		}, $scope1_id, "a", 1, $wg__input_kind, 1, 0, 0, ["a10", "a8"], $scope0_reason, 0);
		$cg__input_kind && _patch_render($scope1_id, "a2");
		$wi__input_kind && _subscribe(_unfilled_if($scope0_reason, 0) && $input_kind__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_kind && "a2", $wg__input_kind);
	}, $scope0_id, 0) });
	_patch_child_end();
	_if(() => {
		{
			const $scope3_id = _scope_id();
			$input_inner__closures ||= /* @__PURE__ */ new Set();
			_set_scope_reason(0);
			_patch_child(1);
			widget_default({ content: _content("a4", () => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_if(() => {
					if (input.inner === "a") {
						const $scope7_id = _scope_id();
						_html("<b>A</b>");
						$wi__input_inner && _scope($scope7_id, {});
						return 0;
					} else if (input.inner === "b") {
						const $scope5_id = _scope_id();
						_html(`<i>B:${_text_mark($scope5_id, "a", input.inner, $wg__input_inner * 2)}</i>`);
						$cg__input_inner && _patch_render($scope5_id, "a6");
						_subscribe($wi__input_inner && $input_inner__closures, _scope($scope5_id, {
							_: _scope_with_id($scope4_id),
							Cj: $wi__input_inner && 1
						}), "a6", $wg__input_inner);
						return 1;
					}
				}, $scope4_id, "a", $wg__input_inner, $wg__input_inner, 0, 0, 1);
				$cg__input_inner && _patch_render($scope4_id, "a5");
				_subscribe($wi__input_inner && $input_inner__closures, _scope($scope4_id, { _: _scope_with_id($scope3_id) }), "a5", $wg__input_inner);
			}, $scope3_id) });
			_patch_child_end();
			_scope($scope3_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, 1, 0, 0, 1);
	_html(`<button>+</button>${_el_mark($scope0_id, "c")}</main>`);
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a7", open);
	_scope($scope0_id, {
		g: input.inner,
		h: open,
		i: $wi__input_kind && _unfilled_if($scope0_reason, 0) && $input_kind__closures,
		a: _existing_scope($childScope),
		j: $wi__input_inner && $input_inner__closures
	}) || _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xg", input.inner, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a9", "g");
}, 1);
