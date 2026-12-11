// template.marko
_shells({ a: "a !a2; b%;<button>t</button><!><!>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_promise = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $global$1 = $global();
	let open = true;
	_html(`<button>t</button>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_await($scope1_id, "a", input.promise, (n) => {
				const $scope2_id = _scope_id();
				_html(`<em>${_text_mark($scope2_id, "a", $global$1.brand + "km", $scope0_page)}</em>`);
				_fill_global_subscribe("a0", $scope2_id, 1);
				_scope($scope2_id, {});
			}, $scope0_page, 1, 0, 0, $scope0_reason, 0, 1);
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "a1");
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "b");
	_script($scope0_id, "a2");
	$fg__input_promise && _patch_render($scope0_id, "a1", "e");
	_patch_let($scope0_id, "a3", open);
	_scope($scope0_id, {
		e: input.promise,
		f: open
	}) || $fg__input_promise && _patch_write($scope0_id, "xe", input.promise, !_server_guard($scope0_reason, 0));
}, 1);
