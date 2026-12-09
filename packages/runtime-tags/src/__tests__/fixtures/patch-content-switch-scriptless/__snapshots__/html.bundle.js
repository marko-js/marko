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
	[],
	["a>", $setup$1]
];
_shells({
	a2: "a2;b%;<!><!><!>",
	a: [$setup, `;${((_w0) => `D/${_w0}&l`)("D%l")};${((_w0) => `<main>${_w0}</main>`)($template)}`],
	a3: "a3;Db%;<i>B:<!></i>",
	a1: "a1,<b>A</b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_kind = _write_if($scope0_reason, 0), $cg__input_kind = _client_guard($scope0_reason, 0), $wg__input_kind = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_kind__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	widget_default({ content: _content("a2", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_if(() => {
			if (input.kind === "a") {
				const $scope3_id = _scope_id();
				_html("<b>A</b>");
				$wi__input_kind && _scope($scope3_id, {});
				return 0;
			} else if (input.kind === "b") {
				const $scope2_id = _scope_id();
				_html(`<i>B:${_text_mark($scope2_id, "a", input.kind, $wg__input_kind * 2, $scope0_reason, 0)}</i>`);
				$cg__input_kind && _patch_render($scope2_id, "a0");
				_subscribe(_unfilled_if($scope0_reason, 0) && $input_kind__closures, _scope($scope2_id, {
					_: $wi__input_kind && _scope_with_id($scope1_id),
					Ce: $wi__input_kind && 1
				}), $cg__input_kind && "a0", $wg__input_kind);
				$wg__input_kind || _resume_branch($scope2_id);
				return 1;
			}
		}, $scope1_id, "a", 1, $wg__input_kind, 1, 0, 0, ["a1", "a3"], $scope0_reason, 0);
		$cg__input_kind && _patch_render($scope1_id, "a4");
		$wi__input_kind && _subscribe(_unfilled_if($scope0_reason, 0) && $input_kind__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_kind && "a4", $wg__input_kind);
	}, $scope0_id, 0) });
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, {
		e: $wi__input_kind && _unfilled_if($scope0_reason, 0) && $input_kind__closures,
		a: _existing_scope($childScope)
	});
}, 1);
