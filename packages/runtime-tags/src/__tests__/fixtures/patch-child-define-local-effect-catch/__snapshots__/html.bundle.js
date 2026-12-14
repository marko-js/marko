// tags/wrap.marko
const $Card_content__walks = "b%c";
const $Card_content__template = "<!><!><!>";
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Card_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Card_content__walks);
const $setup$1 = [[[
	"a>Ta",
	"b4",
	"b3"
]]];
_shells({
	b8: "b8;D ;<em> </em>",
	b3: "b3",
	b4: [[[["Pa", "b8"]]], ";b%;<!><!><!>"],
	b: [$setup$1, `;${((_w0) => `b/${_w0}&b`)($Card_content__walks)};${((_w0) => `<!>${_w0}<!>`)($Card_content__template)}`]
});
var wrap_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_label = _client_guard($scope0_reason, 1), $cg__input_promise = _client_guard($scope0_reason, 2), $wi__input_promise = _write_if($scope0_reason, 2), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	const $input_label__closures = /* @__PURE__ */ new Set();
	const Card = { content: _content("b5", () => {
		const $scope1_id = _scope_id();
		const $Card_content__x__closures = /* @__PURE__ */ new Set();
		_scope_reason();
		const x = input.label + "!";
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_await($scope2_id, "a", input.promise, (v) => {
				const $scope4_id = _scope_id();
				_html(`<em>${_text_mark($scope4_id, "a", v, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</em>`);
				_scope($scope4_id, {});
			}, 1, 0, 0, 0, $scope0_reason, 2);
			$cg__input_promise && _patch_render($scope2_id, "b2");
			$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 2) && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_promise && "b2", 0);
			$wi__input_promise && _resume_branch($scope2_id);
		}, void 0, (err) => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
			_script($scope3_id, "b0", 1, _filled_guard($scope0_reason, 1));
			_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope3_id, "b1", $cg__input_label);
			_subscribe(_unfilled_if($scope0_reason, 1) && $Card_content__x__closures, _scope($scope3_id, { _: _scope_with_id($scope1_id) }), $cg__input_label && "b1");
		}, 0, "b3", "b4");
		$cg__input_label && _patch_render($scope1_id, "b7");
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_label__closures, _scope($scope1_id, {
			b: x,
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			h: $wi__input_label && $Card_content__x__closures
		}), $cg__input_label && "b7", 0) || _filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "xb", x, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope1_id, "b6", "b");
		_resume_branch($scope1_id);
	}, $scope0_id) };
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	Card.content({});
	_patch_child_end();
	_scope($scope0_id, {
		g: $wi__input_promise && $input_promise__closures,
		f: $wi__input_label && $input_label__closures,
		a: _existing_scope($childScope)
	});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)($walks)};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	wrap_default({
		label: input.label,
		promise: input.promise
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
