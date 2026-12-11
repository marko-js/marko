// tags/show-await.marko
const $setup = [[["Pa", "b4"]]];
_shells({
	b2: "b2",
	b3: "b3 !b0;D ;<p> </p>",
	b4: [[[[
		"Ta",
		"b3",
		"b2"
	]]], ";b%;<!><!><!>"],
	b: [$setup, ";b%;<!><!><!>"]
});
var show_await_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_await($scope0_id, "a", input.promise, (x) => {
		const $scope1_id = _scope_id();
		const $await_content__x__closures = /* @__PURE__ */ new Set();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", x, $wg__input_promise, $scope0_reason, 0)}</p>`);
			_script($scope2_id, "b0", $wg__input_promise);
			_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "b1", $cg__input_promise);
			_subscribe(_unfilled_if($scope0_reason, 0) && $await_content__x__closures, _scope($scope2_id, { _: $wi__input_promise && _scope_with_id($scope1_id) }), $cg__input_promise && "b1", $wg__input_promise);
			$wg__input_promise || _resume_branch($scope2_id);
		}, void 0, () => {
			_scope_reason();
			_scope_id();
			_html("<i>caught</i>");
		}, 0, "b2");
		$wi__input_promise && _scope($scope1_id, { d: _unfilled_if($scope0_reason, 0) && $await_content__x__closures });
	}, 1, 0, 1, 0, $scope0_reason, 0);
});

// template.marko
_shells({ a: "a !a2; b b c%;<button class=open>pend</button><button class=settle>settle</button><button class=drop>drop</button><output id=out></output><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_show = _write_guard($scope0_reason, 1), $fg__input_show = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $p__closures = /* @__PURE__ */ new Set();
	let p = input.promise;
	let resolve = void 0;
	let keep = true;
	_html(`<button class=open>pend</button>${_el_mark($scope0_id, "a")}<button${_attr("disabled", true)} class=settle>settle</button>${_el_mark($scope0_id, "b")}<button class=drop>drop</button>${_el_mark($scope0_id, "c")}<output id=out></output>`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_if(() => {
				if (input.show) {
					const $scope2_id = _scope_id();
					_set_scope_reason(2);
					const $childScope = _peek_scope_id($scope2_id, "a", 0);
					show_await_default({ promise: p });
					_patch_child_end();
					_subscribe($p__closures, _scope($scope2_id, {
						_: _scope_with_id($scope1_id),
						a: _existing_scope($childScope)
					}), "a0", 0);
					_resume_branch($scope2_id);
					return 0;
				}
			}, $scope1_id, "a", $wg__input_show, $wg__input_show);
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "d");
	_script($scope0_id, "a2");
	$fg__input_show && _patch_render($scope0_id, "a1", "h");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "a3", p);
	_patch_let($scope0_id, "a4", resolve);
	_patch_let($scope0_id, "a5", keep);
	_scope($scope0_id, {
		h: input.show,
		i: p,
		j: resolve,
		m: $p__closures
	}) || $fg__input_show && _patch_write($scope0_id, "xh", input.show, !_server_guard($scope0_reason, 1));
}, 1);
