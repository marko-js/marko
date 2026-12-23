// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_users = _write_guard($scope0_reason, 0), $wi__input_users = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.users, (user) => {
		const $scope1_id = _scope_id();
		const { name: $name, ...attrs } = user;
		_html(`<p${_attrs(attrs, "#p/0", $scope1_id, "p")}>${_text_mark($scope1_id, "#text/1", $name, $wg__input_users)}</p>${_el_mark($scope1_id, "#p/0")}`);
		_if(() => {
			if (user.friend) {
				const $scope2_id = _scope_id();
				const name = user.friend;
				_html(`<p>${_text_mark($scope2_id, "#text/0", name, $wg__input_users)} knows ${_text_mark($scope2_id, "#text/1", $name, $wg__input_users * 2)}</p>`);
				$wi__input_users && _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "4:4");
				return 0;
			}
		}, $scope1_id, "#text/2", $wg__input_users, $wg__input_users, 0, 0, 1);
		_script($scope1_id, "__tests__/template.marko/effect/attrs#0");
		_scope($scope1_id, {}, "__tests__/template.marko", "1:2", { "EventAttributes:#p/0": ["...attrs", "3:9"] });
	}, 0, $scope0_id, "#text/0", $wg__input_users, $wg__input_users);
	$wi__input_users && _scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
