// template.marko
_shells({ a: "a !a4; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_promise = _filled_guard($scope0_reason, 0), $wi__input_label = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	let $input_label__closures;
	const $global$1 = $global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			$input_label__closures ||= /* @__PURE__ */ new Set();
			_await($scope1_id, "a", input.promise, (n) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "a", $global$1.brand + "km", $scope0_page)}</em>`);
				_fill_global_subscribe("a1", $scope2_id, 1);
				_script($scope2_id, "a0", $scope0_page, _filled_guard($scope0_reason, 1));
				_client_guard($scope0_reason, 1) && _patch_render($scope2_id, "a2");
				_subscribe($wi__input_label && $input_label__closures, _scope($scope2_id, {}), "a2", $scope0_page);
				$scope0_page || _write_guard($scope0_reason, 1) && _resume_branch($scope2_id);
			}, void 0, 1, 0, 0, $scope0_reason, 0);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a3");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a4");
	$fg__input_promise && _patch_render($scope0_id, "a3", "e");
	_patch_let($scope0_id, "a6", open);
	_scope($scope0_id, {
		e: input.promise,
		f: input.label,
		g: open,
		i: $wi__input_label && $input_label__closures
	}) || ($fg__input_promise && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xf", input.label, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a5", "f"));
}, 1);
