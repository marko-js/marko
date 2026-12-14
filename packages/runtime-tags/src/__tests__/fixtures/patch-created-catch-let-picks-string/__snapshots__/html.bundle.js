// tags/pick-panel.marko
const $template = "<!><!><!>";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"Ta",
	"b1",
	"b2"
]]];
_shells({
	b1: "b1;D ;<p> </p>",
	b2: "b2 b8!b3",
	b: [$setup$1, ";b%;<!><!><!>"],
	b0: "b0 b9;D ;<b> </b>"
});
var pick_panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_start = _client_guard($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_start__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	const on = true;
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b6", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "b6", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		let flip = input.start;
		const one = "one";
		const two = "two";
		const pick = flip ? two : one;
		_if(() => {
			{
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", pick)}</b>`);
				_scope($scope3_id, { _: _scope_with_id($scope1_id) });
				return 0;
			}
		}, $scope1_id, "a", 1, 0, 1, 0, 0, ["b0"], 0, 0);
		_html(`<button>flip</button>${_el_mark($scope1_id, "b")}`);
		_script($scope1_id, "b3");
		_patch_write($scope1_id, "wd", one, 1);
		_patch_write($scope1_id, "we", two, 1);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b4", $cg__input_start);
		_filled_guard($scope0_reason, 0) && _patch_let($scope1_id, "b5", flip);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_start__closures, _scope($scope1_id, {
			d: one,
			e: two,
			_: _scope_with_id($scope0_id)
		}), $cg__input_start && "b4");
	}, 0, "b2", "b1");
	_patch_write($scope0_id, "wf", on, 1);
	_scope($scope0_id, {
		d: input.start,
		f: on,
		g: _write_if($scope0_reason, 0) && $input_start__closures,
		h: $wi__input_error && _unfilled_if($scope0_reason, 1) && $input_error__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.start, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b7", "d");
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `D/${_w0}&l`)("b%c")};${((_w0) => `<main>${_w0}</main>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	pick_panel_default({
		error: input.error,
		start: input.start
	});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
