// template.marko
_shells({ a: "a !a2; b%;<button>toggle</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_promise = _write_guard($scope0_reason, 0), $wi__input_promise = _write_if($scope0_reason, 0), $cg__input_promise = _client_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	let open = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", input.promise, (n) => {
					const $scope4_id = _scope_id();
					_html(`<i>${_text_mark($scope4_id, "a", n, $wg__input_promise)}</i>`);
					$wi__input_promise && _scope($scope4_id, {});
				}, $wg__input_promise, 1, 0, 0, $scope0_reason, 0);
				$cg__input_promise && _patch_render($scope2_id, "a0");
				_subscribe($wi__input_promise && $input_promise__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_promise && "a0", 0);
				$wg__input_promise && _resume_branch($scope2_id);
			}, void 0, () => {
				_scope_reason();
				_scope_id();
				_html("<em>caught</em>");
			}, 0, "a1");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		e: input.promise,
		f: open,
		g: $wi__input_promise && $input_promise__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a3", "e");
}, 1);
