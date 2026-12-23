// template.marko
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_people = _write_guard($scope0_reason, 0), $wg__input_pet = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let user = input.user;
	const { id, ...attrs } = user;
	_html(`<button>promote</button>${_el_mark($scope0_id, "a")}<p`);
	_attrs_content(attrs, "b", $scope0_id, "p");
	const { address: home, title: $pattern_title } = input.people.find(({ id }) => id === "b");
	const { city, ...rest } = home;
	const pet = input.pet;
	_html(`</p>${_el_mark($scope0_id, "b")}<p>${_text_mark($scope0_id, "c", user.title)}</p><p>${_text_mark($scope0_id, "d", $pattern_title, $wg__input_people)}</p><p${_attrs(rest, "e", $scope0_id, "p")}>${_text_mark($scope0_id, "f", city, $wg__input_people)}</p>${_el_mark($scope0_id, "e")}`);
	_if(() => {
		if (pet.lang) {
			const $scope1_id = _scope_id();
			const { title: $title, ...others } = pet;
			_html(`<p${_attrs(others, "a", $scope1_id, "p")}>${_text_mark($scope1_id, "b", pet.title, $wg__input_pet)}</p>${_el_mark($scope1_id, "a")}`);
			_script($scope1_id, "a3");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "g", $wg__input_pet, $wg__input_pet, 0, 0, 1);
	_script($scope0_id, "a0");
	_script($scope0_id, "a1");
	_script($scope0_id, "a2");
	_scope($scope0_id, { m: user });
}, 1);
