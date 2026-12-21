// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let b = input.x;
	let show = true;
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			let a = {
				v: b,
				self: _resume_scoped(() => a, "__tests__/template.marko/fn/$a#0", $scope1_id)
			};
			_html(`<p>${_escape(b)}</p><button class=log>log</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/template.marko/effect#2");
			_scope($scope1_id, { a }, "__tests__/template.marko", "4:2", { a: "5:8" });
			return 0;
		}
	}, $scope0_id, "#text/1");
	_script($scope0_id, "__tests__/template.marko/effect#1");
	_scope($scope0_id, {
		b,
		show
	}, "__tests__/template.marko", 0, {
		b: "1:6",
		show: "2:6"
	});
}, 1);
