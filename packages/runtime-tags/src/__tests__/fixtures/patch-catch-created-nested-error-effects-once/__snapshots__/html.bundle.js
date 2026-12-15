// tags/wrap.marko
const $setup$2 = [[]];
_shells({ c: "c;D%;<div><!></div>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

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
	b2: "b2 !b9",
	b3: [[
		[],
		[],
		["c>", $setup$2]
	]],
	b4: "b4;D ;<p> </p>",
	b: [$setup$1, ";b%;<!><!><!>"],
	b1: "b1 !b0;D ;<i> </i>",
	b5: "b5 !b6;D ;<u> </u>"
});
var panel_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_error__OR__input_label = _unfilled_if($scope0_reason, 0), $cg__input_error = _client_guard($scope0_reason, 1), $wg__input_error__OR__input_label = _write_guard($scope0_reason, 0), $cg__input_label = _client_guard($scope0_reason, 2), $wi__input_error = _write_if($scope0_reason, 1), $wi__input_label = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_error__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.error ? boom(input.error) : input.label, $wg__input_error__OR__input_label, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 1) && $cg__input_error && _patch_subscribe($scope1_id, "b11");
		_unfilled_if($scope0_reason, 2) && $cg__input_label && _patch_subscribe($scope1_id, "b12");
		_patch_render($scope1_id, "b13", ((_filled_guard($scope0_reason, 1) ? " ^d" : "") + (_filled_guard($scope0_reason, 2) ? " ^e" : "")).slice(1), $scope0_reason, 0);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_label__closures, _subscribe(_unfilled_if($scope0_reason, 1) && $input_error__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_error && "b11", $wg__input_error__OR__input_label), $cg__input_label && "b12", $wg__input_error__OR__input_label);
		$wg__input_error__OR__input_label || _resume_branch($scope1_id);
	}, void 0, (err) => {
		const $scope2_reason = _scope_reason(), $wi__err_message = _write_if($scope2_reason, 0);
		const $scope2_id = _scope_id();
		const $catch_content__message__closures = /* @__PURE__ */ new Set();
		const message = err.message;
		_patch_write($scope2_id, "xg", message);
		_if(() => {
			if (message) {
				const $scope3_id = _scope_id();
				_html(`<i>${_text_mark($scope3_id, "a", message, 1, 4, 0)}</i>`);
				_script($scope3_id, "b0");
				_scope($scope3_id, { _: _scope_with_id($scope2_id) });
				return 0;
			}
		}, $scope2_id, "a", 1, _write_guard($scope2_reason, 0), 1, 0, 0, ["b1"]);
		_for_of([1, 2], (item) => {
			const $scope4_id = _scope_id();
			const text = `${item}:${message}`;
			_patch_write($scope4_id, "xe", text);
			_html(`<u>${_text_mark($scope4_id, "a", text, 1, 4, 0)}</u>`);
			_script($scope4_id, "b6");
			_script($scope4_id, "b7");
			_patch_write($scope4_id, "wc", item, 1);
			_patch_render($scope4_id, "b8", "^g");
			_scope($scope4_id, {
				c: item,
				e: text,
				_: _scope_with_id($scope2_id)
			});
		}, 0, $scope2_id, "b", 1, 1, 1, 0, 0, "b5", 0, 0);
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope2_id, "c", 0);
		wrap_default({ content: _content("b2", () => {
			_scope_reason();
			const $scope5_id = _scope_id();
			_html(`<s>${_text_mark($scope5_id, "a", message, 1, 4, 0)}</s>`);
			_script($scope5_id, "b9");
			_subscribe(_unfilled_if() && $wi__err_message && $catch_content__message__closures, _scope($scope5_id, { _: _scope_with_id($scope2_id) }), "b10");
		}, $scope2_id, 0) });
		_patch_child_end();
		_scope($scope2_id, {
			g: message,
			h: $wi__err_message && $catch_content__message__closures,
			c: _existing_scope($childScope)
		});
	}, 0, "b3", "b4");
	_scope($scope0_id, {
		d: $wi__input_label && $ui__input_error__OR__input_label && input.error,
		e: $wi__input_error && $ui__input_error__OR__input_label && input.label,
		f: $wi__input_error && $ui__input_error__OR__input_label && $input_error__closures,
		g: $wi__input_label && $ui__input_error__OR__input_label && $input_label__closures
	}) || (_filled_guard($scope0_reason, 1) && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", input.error, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 2)));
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
	_set_scope_reason(38 | _updates_from($scope0_reason, 0) << 3);
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	panel_default({
		label,
		error: input.error
	});
	_patch_child_end();
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", label);
	_scope($scope0_id, {
		f: label,
		b: _existing_scope($childScope)
	});
}, 1);
