// tags/card.marko
const $template = "<span> </span><b> </b>";
const $walks = "D lD l";
const $setup$1 = [[]];
_shells({ b: "b;D lD ;<span> </span><b> </b>" });
var card_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "a", input.v.name.toUpperCase(), _write_guard($scope0_reason, 0), $scope0_reason, 0)}</span><b>${_text_mark($scope0_id, "b", input.label, _write_guard($scope0_reason, 1), $scope0_reason, 1)}</b>`);
	_scope($scope0_id, {});
});

// template.marko
function boom(msg) {
	throw new Error(msg);
}
const $setup = [[[
	"Ta",
	"a6",
	"a5"
]]];
_shells({
	a6: "a6;D ;<p> </p>",
	a9: [[
		[],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`],
	a5: [[[["Pb", "a9"]]]],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 2), $wg__input_label__OR__input_fail = _write_guard($scope0_reason, 0), $cg__input_fail = _client_guard($scope0_reason, 3), $ui__input_label__OR__input_fail = _unfilled_if($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_html(`<p>${_text_mark($scope3_id, "a", input.fail ? boom(input.label) : input.label, $wg__input_label__OR__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope3_id, "a2");
		_unfilled_if($scope0_reason, 3) && $cg__input_fail && _patch_subscribe($scope3_id, "a3");
		_patch_render($scope3_id, "a4", ((_filled_guard($scope0_reason, 2) ? " ^e" : "") + (_filled_guard($scope0_reason, 3) ? " ^f" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 3) && $input_fail__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope3_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			Ch: $wi__input_label && 1
		}), $cg__input_label && "a2", $wg__input_label__OR__input_fail), $cg__input_fail && "a3", $wg__input_label__OR__input_fail);
		$wg__input_label__OR__input_fail || _resume_branch($scope3_id);
	}, void 0, (err) => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<i>${_text_mark($scope1_id, "a", err.message, 1, 4, 0)}</i>`);
		_await($scope1_id, "b", input.promise, (x) => {
			const $scope2_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | _updates_from($scope0_reason, 2) << 3);
			const $childScope = _peek_scope_id($scope2_id, "a", 0);
			card_default({
				v: x,
				label: input.label
			});
			_patch_child_end();
			_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope2_id, "a0", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _scope($scope2_id, { a: _existing_scope($childScope) }), $cg__input_label && "a0", 0);
			_resume_branch($scope2_id);
		}, 1, 0, 0, 0, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope1_id, "a1", 1);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 1) && "a1");
	}, 0, "a5", "a6");
	_scope($scope0_id, {
		d: input.promise,
		e: input.label,
		f: $wi__input_label && $ui__input_label__OR__input_fail && input.fail,
		h: $wi__input_label && $input_label__closures,
		g: _write_if($scope0_reason, 1) && $input_promise__closures,
		i: _write_if($scope0_reason, 3) && $ui__input_label__OR__input_fail && $input_fail__closures
	}) || (_filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.promise, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a7", "d"), _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a8", "e"), _filled_guard($scope0_reason, 3) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.fail, !_server_guard($scope0_reason, 3)));
}, 1);
