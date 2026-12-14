// tags/card/index.marko
const $template = "<section><h2> </h2><!><footer><!></footer></section>";
const $walks = "E l%bD%m";
const $setup$1 = [[]];
_shells({ b: "b;E l%bD%;<section><h2> </h2><!><footer><!></footer></section>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_content = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<section><h2>${_text_mark($scope0_id, "a", input.title, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</h2>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 1);
	_html("<footer>");
	_dynamic_tag($scope0_id, "c", input.content, {}, 10, 0, 0, $wg__input_content, $scope0_reason, 1);
	_html("</footer></section>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a1: "a1;D ;<em> </em>",
	a: [$setup, `;${((_w0) => `D/${_w0}&l`)($walks)};${((_w0) => `<main>${_w0}</main>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_note = _client_guard($scope0_reason, 1), $wg__input_note = _write_guard($scope0_reason, 1), $wi__input_note = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_note__closures = /* @__PURE__ */ new Set();
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	card_default({
		title: input.title,
		content: _content("a1", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_html(`<em>${_text_mark($scope1_id, "a", input.note, $wg__input_note, $scope0_reason, 1)}</em>`);
			$cg__input_note && _patch_render($scope1_id, "a0");
			_subscribe(_unfilled_if($scope0_reason, 1) && $input_note__closures, _scope($scope1_id, { _: $wi__input_note && _scope_with_id($scope0_id) }), $cg__input_note && "a0", $wg__input_note);
			$wg__input_note || _resume_branch($scope1_id);
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, {
		f: $wi__input_note && _unfilled_if($scope0_reason, 1) && $input_note__closures,
		a: _existing_scope($childScope)
	});
}, 1);
