// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_people = _write_guard($scope0_reason, 0), $wg__input_pet = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let user = input.user;
	const { id, ...attrs } = user;
	_html(`<button>promote</button>${_el_mark($scope0_id, "#button/0")}<p`);
	_attrs_content(attrs, "#p/1", $scope0_id, "p");
	const { address: home, title: $pattern_title } = input.people.find(({ id }) => id === "b");
	const { city, ...rest } = home;
	const pet = input.pet;
	_html(`</p>${_el_mark($scope0_id, "#p/1")}<p>${_text_mark($scope0_id, "#text/2", user.title)}</p><p>${_text_mark($scope0_id, "#text/3", $pattern_title, $wg__input_people)}</p><p${_attrs(rest, "#p/4", $scope0_id, "p")}>${_text_mark($scope0_id, "#text/5", city, $wg__input_people)}</p>${_el_mark($scope0_id, "#p/4")}`);
	_if(() => {
		if (pet.lang) {
			const $scope1_id = _scope_id();
			const { title: $title, ...others } = pet;
			_html(`<p${_attrs(others, "#p/0", $scope1_id, "p")}>${_text_mark($scope1_id, "#text/1", pet.title, $wg__input_pet)}</p>${_el_mark($scope1_id, "#p/0")}`);
			_script($scope1_id, "__tests__/template.marko/effect/others#3");
			_scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "16:2", { "EventAttributes:#p/0": ["...others", "18:9"] });
			return 0;
		}
	}, $scope0_id, "#text/6", $wg__input_pet, $wg__input_pet, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko/effect/rest#0");
	_script($scope0_id, "__tests__/template.marko/effect/attrs#1");
	_script($scope0_id, "__tests__/template.marko/effect#2");
	_scope($scope0_id, { user }, "__tests__/template.marko", 0, {
		user: "1:6",
		"EventAttributes:#p/1": ["...attrs", "4:7"],
		"EventAttributes:#p/4": ["...rest", "12:7"]
	});
}, 1);
