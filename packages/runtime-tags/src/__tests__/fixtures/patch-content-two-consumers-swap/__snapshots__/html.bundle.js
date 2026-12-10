// tags/card/index.marko
const $template = "<section><h2> </h2><!></section>";
const $walks = "E l%l";
const $setup$1 = [[]];
_shells({ b: "b;E l%;<section><h2> </h2><!></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<section><h2>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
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
	a3: "a3;D ;<em> </em>",
	a1: "a1;D ;<em> </em>",
	a: [$setup, `;${((_w0) => `D/${_w0}&%l`)($walks)};${((_w0) => `<main>${_w0}<!></main>`)($template)}`],
	a5: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 3), $wg__input_note = _write_guard($scope0_reason, 3), $wi__input_note = _write_if($scope0_reason, 3), $ui__input_show = _unfilled_if($scope0_reason, 4), $ui__input_note = _unfilled_if($scope0_reason, 3), $wi__input_show = _write_if($scope0_reason, 4), $fg__input_t = _filled_guard($scope0_reason, 5), $cg__input_show = _client_guard($scope0_reason, 4);
	const $scope0_id = _scope_id();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({
		title: input.t1,
		content: _content("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 3)}</em>`);
			$cg__input_note && _patch_render($scope1_id, "a0");
			_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope1_id, { _: $wi__input_note && _scope_with_id($scope0_id) }), $cg__input_note && "a0", $wg__input_note);
			$wg__input_note || _resume_branch($scope1_id);
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_if(() => {
		if (input.show) {
			const $scope2_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 5) << 1);
			const $childScope2 = _peek_scope_id($scope2_id, "a", 1);
			card_default({
				title: input.t2,
				content: _content("a3", () => {
					_scope_reason();
					const $scope3_id = _scope_id();
					_html(`<em>${_text_mark($scope3_id, "a", input.note, $wg__input_note, $scope0_reason, 3)}</em>`);
					$cg__input_note && _patch_render($scope3_id, "a2");
					_subscribe(_unfilled_if($scope0_reason, 3) && $input_note__closures, _scope($scope3_id, {
						_: _write_if($scope0_reason, 0) && _scope_with_id($scope2_id),
						Ci: $wi__input_note && 1
					}), $cg__input_note && "a2", $wg__input_note);
					$wg__input_note || _resume_branch($scope3_id);
				}, $scope2_id, 0)
			});
			_patch_child_end();
			_client_guard($scope0_reason, 5) && _patch_render($scope2_id, "a4");
			_scope($scope2_id, {
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				a: _existing_scope($childScope2)
			});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 4), 1, 0, 0, ["a5"], $scope0_reason, 4);
	_html("</main>");
	$fg__input_t && $cg__input_show && _patch_render($scope0_id, "a4", "h");
	_scope($scope0_id, {
		f: $wi__input_show && ($ui__input_show || $ui__input_note) && input.note,
		h: $wi__input_show && ($ui__input_show || _unfilled_if($scope0_reason, 5)) && input.t2,
		i: $wi__input_note && ($ui__input_note || $ui__input_show) && $input_note__closures,
		a: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 3) && $ui__input_show && _patch_write($scope0_id, "xf", input.note, !_server_guard($scope0_reason, 3)) && $cg__input_show && _patch_subscribers($scope0_id, "a6", "f"), $fg__input_t && $ui__input_show && _patch_write($scope0_id, "xh", input.t2, !_server_guard($scope0_reason, 5)));
}, 1);
