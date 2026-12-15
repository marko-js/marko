// tags/sink.marko
const $template$1 = "<button class=call>call</button>";
const $setup$2 = [[]];
_shells({ b: "b; ;<button class=call>call</button>" });
var sink_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_fn = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<button class=call>call</button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "b0", 1, $fg__input_fn);
	_scope($scope0_id, { d: input.fn }) || $fg__input_fn && _patch_write($scope0_id, "xd", input.fn, !_server_guard($scope0_reason, 0));
});

// tags/wrap.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_content__OR__input_title__OR__input_promise = _unfilled_if($scope0_reason, 2), $fg__input_content = _filled_guard($scope0_reason, 3), $fg__input_title = _filled_guard($scope0_reason, 4), $fg__input_promise = _filled_guard($scope0_reason, 5);
	const $scope0_id = _scope_id();
	$fg__input_title && _patch_write($scope0_id, "xe", input.title, !_server_guard($scope0_reason, 4));
	_dynamic_tag($scope0_id, "a", input.content, {
		fn: _bind_resume(() => {
			document.getElementById("out").textContent = "v:" + input.title;
		}, "c0", $scope0_id),
		promise: input.promise
	}, 1, 0, 0, _write_guard($scope0_reason, 2), $scope0_reason, 2, 0, 3);
	(!_client_guard($scope0_reason, 3) || !_client_guard($scope0_reason, 4) || !_client_guard($scope0_reason, 5)) && _patch_render($scope0_id, "c1", (($fg__input_content ? " d" : "") + ($fg__input_title ? " e" : "") + ($fg__input_promise ? " f" : "")).slice(1), $scope0_reason, 2);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 1) && $ui__input_content__OR__input_title__OR__input_promise && input.content,
		e: input.title,
		f: _write_if($scope0_reason, 0) && $ui__input_content__OR__input_title__OR__input_promise && input.promise
	}) || ($fg__input_content && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xd", input.content, !_server_guard($scope0_reason, 3)), $fg__input_promise && _unfilled_if($scope0_reason, 0) && _patch_write($scope0_id, "xf", input.promise, !_server_guard($scope0_reason, 5)));
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a4: [[
		[],
		[],
		["b>", $setup$2]
	], `;${/*@__PURE__*/ ((_w0) => `D l/${_w0}&`)(" b")};${/*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template$1)}`],
	a5: [[[["Pa", "a4"]]], ";b%;<!><!><!>"],
	a3: [[[[
		"Ta",
		"a5",
		"",
		"a2"
	]]]],
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<output id=out></output>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_title__OR__input_promise = _updates_from($scope0_reason, 0), $uf__input_title = _updates_from($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html("<output id=out></output>");
	_set_scope_reason($uf__input_title << 1 | $uf__input_title__OR__input_promise << 3 | $uf__input_title__OR__input_promise << 5 | $uf__input_title << 9 | _updates_from($scope0_reason, 2) << 11);
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	wrap_default({
		title: input.title,
		promise: input.promise,
		content: _content_resume("a3", ({ fn, promise }) => {
			const $scope1_reason = _scope_reason(), $wi__fn__OR__promise = _write_if($scope1_reason, 0), $wi__fn = _write_if($scope1_reason, 1), $wi__promise = _write_if($scope1_reason, 2);
			const $scope1_id = _scope_id(), $ui__input_title__OR__input_promise = _unfilled_if($scope0_reason, 0);
			const $wrap_content__fn__closures = /* @__PURE__ */ new Set();
			const $wrap_content__promise__closures = /* @__PURE__ */ new Set();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", promise, (value) => {
					const $scope3_id = _scope_id();
					_html(`<p>${_text_mark($scope3_id, "a", value, 1, 4, 0)}</p>`);
					const $childScope = _peek_scope_id($scope3_id, "b", 0);
					sink_default({ fn });
					_patch_child_end();
					_subscribe(_unfilled_if() && $wi__fn && $wrap_content__fn__closures, _scope($scope3_id, { b: _existing_scope($childScope) }), "a0");
				}, 1);
				$wi__fn__OR__promise && _subscribe(_unfilled_if() && $wi__promise && $wrap_content__promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), "a1", 0);
				$wi__fn__OR__promise && _write_guard($scope1_reason, 2) && _resume_branch($scope2_id);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("loading");
			}, void 0, "a2");
			$wi__fn__OR__promise && _scope($scope1_id, {
				f: $wi__fn && (_unfilled_if($scope1_reason, 1) || $ui__input_title__OR__input_promise) && $wrap_content__fn__closures,
				g: $wi__promise && (_unfilled_if($scope1_reason, 2) || $ui__input_title__OR__input_promise) && $wrap_content__promise__closures
			});
		}, $scope0_id)
	});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope2) });
}, 1);
