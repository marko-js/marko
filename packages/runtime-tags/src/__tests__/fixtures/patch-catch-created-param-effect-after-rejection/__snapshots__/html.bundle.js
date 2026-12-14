// tags/panel.marko
const $template = "<!><!><!>";
function boom$1(error) {
	throw error;
}
const $setup$1 = [[[
	"Ta",
	"b4",
	"b3"
]]];
_shells({
	b4: "b4;D ;<p> </p>",
	b3: "b3",
	b: [$setup$1, ";b%;<!><!><!>"]
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error = _write_guard($scope0_reason, 1), $wi__input_error = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.error ? boom$1(input.error) : "ok", $wg__input_error, $scope0_reason, 1)}</p>`);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope2_id, "b2", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope2_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "b2", $wg__input_error);
		$wg__input_error || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<em>${_text_mark($scope1_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</em>`);
		_script($scope1_id, "b0", $wg__input_label, _filled_guard($scope0_reason, 0));
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b1", $cg__input_label);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_label__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), $cg__input_label && "b1", $wg__input_label);
		$wg__input_label || _resume_branch($scope1_id);
	}, 0, "b3", "b4");
	_scope($scope0_id, {
		d: input.label,
		f: _write_if($scope0_reason, 0) && $input_label__closures,
		g: $wi__input_error && _unfilled_if($scope0_reason, 1) && $input_error__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "b5", "d");
});

// template.marko
function boom(message) {
	throw new Error(message);
}
const $setup = [
	[],
	["a2"],
	["c>", $setup$1]
];
_shells({
	a: [$setup, `;${((_w0) => ` b%b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button><!>${_w0}<!>`)($template)}`],
	a1: "a1 !;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		if (input.fail) {
			const $scope1_id = _scope_id();
			let open = true;
			_if(() => {
				{
					const $scope2_id = _scope_id();
					_html(`<p>${_escape(boom("client"))}</p>`);
					_scope($scope2_id, {});
					return 0;
				}
			}, $scope1_id, "a", 1, 1, 0, 0, 1);
			_patch_let($scope1_id, "a0", open);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_set_scope_reason(2 | _updates_from($scope0_reason, 1) << 3);
	const $childScope = _peek_scope_id($scope0_id, "c", 0);
	panel_default({
		label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a3", label);
	_scope($scope0_id, {
		h: label,
		c: _existing_scope($childScope)
	});
}, 1);
