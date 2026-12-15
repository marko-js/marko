// tags/panel.marko
const $template = "<!><!><!>";
function boom(error) {
	throw error;
}
const $setup$1 = [[[
	"Ta",
	"b4",
	"b3"
]]];
_shells({
	b3: "b3 a> b>",
	b4: "b4;D ;<p> </p>",
	b: [$setup$1, ";b%;<!><!><!>"],
	b2: "b2;D ;<u> </u>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_error = _client_guard($scope0_reason, 0), $wg__input_error = _write_guard($scope0_reason, 0), $wi__input_error = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_error__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.error ? boom(input.error) : "ok", $wg__input_error, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "b8", $cg__input_error);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_error__closures, _scope($scope1_id, { _: $wi__input_error && _scope_with_id($scope0_id) }), $cg__input_error && "b8", $wg__input_error);
		$wg__input_error || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__err_message__closures = /* @__PURE__ */ new Set();
		const Message = { content: _content("b5", ({ text }) => {
			const $scope3_id = _scope_id();
			const $scope3_reason = _scope_reason(), $uf__text = _updates_from($scope3_reason, 0);
			const detail = `${text}: ${err.message}`;
			_html(`<i>${_text_mark($scope3_id, "a", detail, 1, (2 | $uf__text) << 1, 0)}</i>`);
			_for_of([1, 2], (item) => {
				const $scope4_id = _scope_id(), $fg__text = _filled_guard($scope3_reason, 0);
				_html(`<u>${_text_mark($scope4_id, "a", item, 0, 0, 0)}</u>`);
				_patch_write($scope4_id, "wc", item, 1);
				_script($scope4_id, "b0", 0, $fg__text, $fg__text && "^e", "b1", $scope3_reason, 0);
				_scope($scope4_id, {
					c: item,
					_: _scope_with_id($scope3_id)
				});
			}, 0, $scope3_id, "b", 1, 1, 1, 0, 0, "b2", 0, 0);
			_script($scope3_id, "b6", 1, _filled_guard((2 | $uf__text) << 1, 0));
			_subscribe(_unfilled_if((2 | $uf__text) << 1, 0) && $wi__err_message && $catch_content__err_message__closures, _scope($scope3_id, {
				e: text,
				g: detail,
				_: ($wi__err_message || _write_if($scope3_reason, 0)) && _scope_with_id($scope2_id)
			}), _client_guard((2 | $uf__text) << 1, 0) && "b7") || (_filled_guard($scope3_reason, 0) && _patch_write($scope3_id, "xe", text, !_server_guard($scope3_reason, 0)), _filled_guard((2 | $uf__text) << 1, 0) && _patch_write($scope3_id, "xg", detail, !_server_guard((2 | $uf__text) << 1, 0)));
		}, $scope2_id) };
		const $childScope = _peek_scope_id($scope2_id, "a", 0);
		Message.content({ text: err.message });
		_patch_child_end();
		_set_scope_reason(0);
		const $childScope2 = _peek_scope_id($scope2_id, "b", 1);
		Message.content({ text: "k" });
		_patch_child_end();
		_scope($scope2_id, {
			e: _unfilled_if($scope2_reason, 0) && err?.message,
			f: $wi__err_message && $catch_content__err_message__closures,
			a: _existing_scope($childScope),
			b: _existing_scope($childScope2)
		});
	}, 0, "b3", "b4");
	_scope($scope0_id, { e: $wi__input_error && _unfilled_if($scope0_reason, 0) && $input_error__closures });
});

// template.marko
const $setup = [
	[],
	["a0"],
	["b>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => ` b/${_w0}&b`)("b%c")};${((_w0) => `<button class=rename>rename</button>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let label = "label";
	_html(`<button class=rename>rename</button>${_el_mark($scope0_id, "a")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({ error: input.error });
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		f: label,
		b: _existing_scope($childScope)
	});
}, 1);
