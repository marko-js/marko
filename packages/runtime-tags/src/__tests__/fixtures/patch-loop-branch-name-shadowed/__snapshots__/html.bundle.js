// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a3: "a3 !a0; b%;<button>toggle</button><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_users = _write_if($scope0_reason, 1), $wg__input_users__OR__input_labels = _write_guard($scope0_reason, 0), $wg__input_labels = _write_guard($scope0_reason, 2), $sg__input_labels = _server_guard($scope0_reason, 2), $wi__input_labels = _write_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_labels__closures;
	_for_of(input.users, ($user) => {
		const $scope1_id = _scope_id();
		let $for_content__name__closures;
		$input_labels__closures ||= /* @__PURE__ */ new Set();
		_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "xf", $user?.name, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope1_id, "a6", "f");
		let open = true;
		_html(`<button>toggle</button>${_el_mark($scope1_id, "a")}`);
		_if(() => {
			{
				const $scope2_id = _scope_id();
				$for_content__name__closures ||= /* @__PURE__ */ new Set();
				_for_of(input.labels, (user) => {
					const $scope3_id = _scope_id();
					_html(`<p>${_text_mark($scope3_id, "a", $user.name + user, $wg__input_users__OR__input_labels)}</p>`);
					_patch_render($scope3_id, "a7", _filled_guard($scope0_reason, 1) && "^^f", $scope0_reason, 0);
					_subscribe($wi__input_users && $for_content__name__closures, _scope($scope3_id, {
						c: $wi__input_users && user,
						_: _scope_with_id($scope2_id)
					}), "a2", $wg__input_users__OR__input_labels);
				}, 0, $scope2_id, "a", $wg__input_labels, $wg__input_labels, 0, 0, 1);
				_client_guard($scope0_reason, 2) && _patch_render($scope2_id, "a1");
				_subscribe($wi__input_labels && $input_labels__closures, _scope($scope2_id, {}), "a1", $wg__input_labels);
				return 0;
			}
		}, $scope1_id, "b");
		_script($scope1_id, "a0");
		_patch_let($scope1_id, "a4", open);
		_scope($scope1_id, {
			e: open,
			f: $user?.name,
			_: _scope_with_id($scope0_id),
			g: $wi__input_users && $for_content__name__closures
		});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 1);
	_scope($scope0_id, {
		e: (!$sg__input_labels || _unfilled_if($scope0_reason, 1) || $input_labels__closures) && input.labels,
		f: $wi__input_labels && $input_labels__closures
	}) || _filled_guard($scope0_reason, 2) && (!$sg__input_labels || _unfilled_if($scope0_reason, 1) || $input_labels__closures) && _patch_write($scope0_id, "xe", input.labels, !$sg__input_labels) && _patch_subscribers($scope0_id, "a5", "e");
}, 1);
