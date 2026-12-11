// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let log = [];
	let nativeLabel = "n1";
	let nativeEnabled = true;
	let portalMounted = true;
	_html(`<div id=box><button id=inner-bubble>Bubble</button>${_el_mark($scope0_id, "b")}<button id=inner-stop>Stop</button>${_el_mark($scope0_id, "c")}</div>${_el_mark($scope0_id, "a")}`);
	_if(() => {
		{
			const $scope1_id = _scope_id();
			_script($scope1_id, "a1", 0);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "d");
	_html(`<button id=update-native>Update Native</button>${_el_mark($scope0_id, "e")}<button id=toggle-native>Toggle Native</button>${_el_mark($scope0_id, "f")}<button id=toggle-portal>Toggle Portal</button>${_el_mark($scope0_id, "g")}<output>${_text_mark($scope0_id, "h", log.join(","))}</output>`);
	_script($scope0_id, "a2");
	_script($scope0_id, "a3");
	_scope($scope0_id, {
		i: log,
		j: nativeLabel,
		k: nativeEnabled,
		l: portalMounted
	});
}, 1);
