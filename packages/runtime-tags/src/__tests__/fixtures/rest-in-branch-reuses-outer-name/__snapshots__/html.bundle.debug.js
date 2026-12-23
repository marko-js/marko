// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_pages = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let open = true;
	const link = input.home;
	_html(`<button>Toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_for_of(input.pages, (page) => {
		const $scope1_id = _scope_id();
		const { label: $label, ...$link } = page || {};
		_if(() => {
			if (open) {
				const $scope2_id = _scope_id();
				_html(`<a${_attrs($link, "#a/0", $scope2_id, "a")}>${_text_mark($scope2_id, "#text/1", page.label, $wg__input_pages)}</a>${_el_mark($scope2_id, "#a/0")}`);
				_script($scope2_id, "__tests__/template.marko/effect/link#1");
				_scope($scope2_id, {}, "__tests__/template.marko", "5:4", { "EventAttributes:#a/0": ["...link", "7:11"] });
				return 0;
			}
		}, $scope1_id, "#text/0", 1, 1, 0, 0, 1);
		_html(`<a${_attr("href", link.href)}>Home</a>${_el_mark($scope1_id, "#a/1", _write_guard($scope0_reason, 0))}`);
		_scope($scope1_id, {
			label: page?.label,
			$link,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "4:2", {
			label: "6:14",
			$link: "6:24"
		});
	}, 0, $scope0_id, "#text/1", 1, $wg__input_pages);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		open,
		link_href: _write_if($scope0_reason, 1) && link?.href
	}, "__tests__/template.marko", 0, {
		open: "1:6",
		link_href: ["link.href", "3:8"]
	});
}, 1);
