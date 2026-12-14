// template.marko
_shells({ a: "a !a2; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_label = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let $input_label__closures;
	$global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_await($scope1_id, "a", Promise.resolve(1), (n) => {
				const $scope2_id = _scope_id();
				_script($scope2_id, "a0", 0, _filled_guard($scope0_reason, 0));
				_client_guard($scope0_reason, 0) && _patch_render($scope2_id, "a1");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}), "a1", 0);
				_write_guard($scope0_reason, 0) && _resume_branch($scope2_id);
			}, void 0, 1, 0, 0, 0, 0);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a2");
	_patch_let($scope0_id, "a4", open);
	_scope($scope0_id, {
		e: input.label,
		f: open,
		g: $wi__input_label && $input_label__closures
	}) || _filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xe", input.label, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a3", "e");
}, 1);
